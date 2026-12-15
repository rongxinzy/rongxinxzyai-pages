import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { client } from './client-demo-source.mjs';

const sources = new Map();
export const clientCapabilityPatches = [];
function patch(file, id, description, transform) {
  const filename = path.join(client, file).replaceAll('\\', '/');
  const original = readFileSync(filename, 'utf8').replaceAll('\r\n', '\n');
  const patched = transform(original);
  sources.set(filename, patched);
  clientCapabilityPatches.push({
    id,
    file,
    description,
    sha256: createHash('sha256').update(patched).digest('hex'),
  });
}
function replaceOnce(source, before, after) {
  if (source.split(before).length !== 2)
    throw new Error('Demo capability patch no longer matches the pinned client; review its UI');
  return source.replace(before, after);
}
function removeBlock(source, startMarker, endMarker, label) {
  if (source.split(startMarker).length !== 2)
    throw new Error(`Demo capability patch no longer matches ${label}`);
  const from = source.indexOf(startMarker);
  const to = source.indexOf(endMarker, from);
  if (to < 0) throw new Error(`Demo capability patch cannot find the end of ${label}`);
  return source.slice(0, from) + source.slice(to + endMarker.length);
}

patch(
  'src/renderer/components/LoginButton.tsx',
  'preview-account-menu-v2',
  'Omit account login and logout from the fixed browser sample identity',
  source =>
    replaceOnce(
      replaceOnce(
        source,
        ') : !isEnterpriseManaged ? (',
        ') : false ? (',
      ),
      '          {hasAuthenticatedAccount ? (\n            <>\n              <Separator className="my-1" />\n              <Button',
      '          {false ? (\n            <>\n              <Separator className="my-1" />\n              <Button',
    ),
);

patch(
  'src/renderer/components/settings/channels/ChannelsPage.tsx',
  'preview-wecom-cancellation-v2',
  'Treat browser-only authorization refusal as cancellation without credentials or a rejection',
  source =>
    replaceOnce(
      source,
      "      const bot = await WecomAIBotSDK.openBotInfoAuthWindow({ source: 'zhiyuan-ai' });",
      "      const bot = await WecomAIBotSDK.openBotInfoAuthWindow({ source: 'zhiyuan-ai' });\n      if (!bot) {\n        setWecomQuickSetupStatus('idle');\n        return;\n      }",
    ),
);

patch(
  'src/renderer/components/window/WindowTitleBar.tsx',
  'preview-window-controls-v1',
  'Omit operating-system window controls inside the embedded webpage',
  source => {
    replaceOnce(source, 'export default WindowTitleBar;', '');
    // There is no browser replacement for native window controls.
    return `type Props = { isOverlayActive?: boolean; inline?: boolean; className?: string };
export default function WindowTitleBar(_props: Props) { return null; }
`;
  },
);

patch(
  'src/renderer/components/settings/general/GeneralSettingsPanel.tsx',
  'preview-general-settings-v2',
  'Omit OS startup, sleep and system proxy controls',
  source => {
    let result = removeBlock(
      source,
      "      <section className=\"flex flex-col gap-4\">\n        <h2 className=\"text-base font-semibold text-foreground\">\n          {i18nService.t('settingsSectionStartup')}",
      '      </section>\n',
      'settingsSectionStartup',
    );
    result = removeBlock(
      result,
      "        <details className=\"group rounded-xl border border-border bg-card\">\n          <summary className=\"flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-foreground select-none [&::-webkit-details-marker]:hidden\">\n            <span>{i18nService.t('useSystemProxy')}</span>",
      '        </details>\n',
      'useSystemProxy',
    );
    return result;
  },
);

patch(
  'src/renderer/components/settings/constants.ts',
  'preview-settings-companion-tab-v1',
  'Omit desktop-pet companion settings tab in browser preview',
  source =>
    replaceOnce(
      source,
      "tabs: ['general', 'models', 'memory', 'companion', 'channels', 'about']",
      "tabs: ['general', 'models', 'memory', 'channels', 'about']",
    ),
);

patch(
  'src/renderer/components/localInference/components/LocalInferenceSettingsSheet.tsx',
  'preview-inference-settings-v2',
  'Retain memory settings; omit native storage, runtime and network access sections',
  source => {
    let result = removeBlock(
      source,
      '          <section ref={storageRef} className="flex flex-col gap-4">',
      '          <Separator />\n\n',
      'storageRef',
    );
    result = removeBlock(
      result,
      '\n          <Separator />\n\n          <section ref={runtimeRef} className="flex flex-col gap-4">',
      '          </section>\n        </div>',
      'runtimeAndDeveloperRefs',
    );
    result = replaceOnce(
      result,
      '          </section>\n\n      </SheetContent>',
      '          </section>\n        </div>\n      </SheetContent>',
    );
    return result;
  },
);

export const clientCapabilityPlugin = {
  name: 'client-browser-capability-boundary',
  enforce: 'pre',
  load(id) {
    return sources.get(id.split('?')[0].replaceAll('\\', '/'));
  },
};
