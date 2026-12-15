import {
  ScheduleKind,
  SessionTarget,
  WakeMode,
  PayloadKind,
  DeliveryMode,
  TaskStatus,
} from '@client/../scheduledTask/constants';
import type { ScheduledTask, ScheduledTaskRunWithName } from '@client/../scheduledTask/types';
import { now, phrase, words, workspace, sessions, skills, agents } from './sample-data';
import { desktopOnly } from './boundary-notice';

type Handler = (...args: unknown[]) => unknown;
type Register = (prefix: string, methods: Record<string, Handler>) => void;
const object = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
const ok = { success: true };
export function installFeatureMocks(
  register: Register,
  emit: (name: string, value: unknown) => void,
) {
  const taskState = {
    nextRunAtMs: now + 86400000,
    lastRunAtMs: now - 3600000,
    lastStatus: TaskStatus.Success,
    lastError: null,
    lastDurationMs: 60000,
    runningAtMs: null,
    consecutiveErrors: 0,
  };
  const tasks: ScheduledTask[] = [
    {
      id: 'weekly-sales',
      name: phrase('每周销售简报', 'Weekly sales brief'),
      description: words.reasoning,
      enabled: true,
      schedule: { kind: ScheduleKind.Cron, expr: '0 9 * * 1', tz: 'Asia/Shanghai' },
      sessionTarget: SessionTarget.Isolated,
      wakeMode: WakeMode.Now,
      payload: { kind: PayloadKind.AgentTurn, message: words.draft, model: 'custom_0/Qwen3-8B' },
      delivery: { mode: DeliveryMode.None },
      workspaceId: workspace.id,
      sessionKey: null,
      state: { ...taskState },
      createdAt: new Date(now).toISOString(),
      updatedAt: new Date(now).toISOString(),
    },
  ];
  const runs: ScheduledTaskRunWithName[] = [
    {
      id: 'weekly-run',
      taskId: tasks[0].id,
      taskName: tasks[0].name,
      sessionId: sessions[0].id,
      sessionKey: null,
      status: TaskStatus.Success,
      startedAt: new Date(now - 3600000).toISOString(),
      finishedAt: new Date(now - 3540000).toISOString(),
      durationMs: 60000,
      error: null,
    },
  ];
  const taskTemplate = structuredClone(tasks[0]);
  const runTemplate = structuredClone(runs[0]);
  const agentTemplate = structuredClone(agents[0]);
  register('scheduledTasks', {
    list: () => ({ ...ok, tasks }),
    listChannels: () => ({ ...ok, channels: [] }),
    listConversations: () => ({ ...ok, conversations: [] }),
    listDeliveries: () => ({ ...ok, deliveries: [] }),
    listRuns: () => ({ ...ok, runs }),
    listAllRuns: () => ({ ...ok, runs }),
    getRuns: () => ({ ...ok, runs }),
    create: input => {
      const task = {
        ...structuredClone(taskTemplate),
        ...object(input),
        id: crypto.randomUUID(),
        state: { ...taskState },
      };
      tasks.push(task);
      return { ...ok, task };
    },
    update: (id, input) => {
      const task = tasks.find(item => item.id === id);
      if (task) Object.assign(task, input);
      return { ...ok, task };
    },
    toggle: (id, enabled) => {
      const task = tasks.find(item => item.id === id);
      if (task) task.enabled = Boolean(enabled);
      return { ...ok, task };
    },
    delete: id => {
      const index = tasks.findIndex(item => item.id === id);
      if (index >= 0) tasks.splice(index, 1);
      return ok;
    },
    preflight: () => ({ ...ok, hasChannel: false }),
    runManually: async id => {
      const task = tasks.find(item => item.id === id);
      if (!task) return { success: false };
      task.state.runningAtMs = Date.now();
      emit('scheduledTasks.onStatusUpdate', { taskId: task.id, state: task.state });
      await new Promise(resolve => window.setTimeout(resolve, 800));
      task.state = { ...taskState, runningAtMs: null, lastRunAtMs: Date.now() };
      emit('scheduledTasks.onStatusUpdate', { taskId: task.id, state: task.state });
      runs.unshift({
        ...runTemplate,
        id: crypto.randomUUID(),
        taskId: task.id,
        taskName: task.name,
      });
      return ok;
    },
    getChannelOptions: () => ({ ...ok, channels: [] }),
    getConversations: () => ({ ...ok, conversations: [] }),
  });
  register('agents', {
    getPresetExperts: () => ({
      ...ok,
      experts: [
        {
          name: 'sales-analyst',
          displayName: { zh: '销售分析师', en: 'Sales analyst' },
          profession: { zh: '经营分析', en: 'Business analysis' },
          displayDescription: { zh: words.reasoning, en: words.reasoning },
          categoryId: 'analysis',
          tags: [],
          quickPrompts: [{ zh: words.draft, en: words.draft }],
          workflow: words.tools,
          path: '/experts/sales-analyst',
        },
      ],
    }),
    importExpertPackage: () => {
      const agent = {
        ...agentTemplate,
        id: 'sales-analyst',
        name: phrase('销售分析师', 'Sales analyst'),
        presetId: 'sales-analyst',
        isDefault: false,
        source: 'preset' as const,
      };
      if (!agents.some(item => item.id === agent.id)) agents.push(agent);
      return { ...ok, agentIds: [agent.id], agents: [agent] };
    },
  });
  const servers = [
    {
      id: 'sales-files',
      name: phrase('销售资料', 'Sales documents'),
      description: words.reasoning,
      transportType: 'stdio',
      command: 'filesystem',
      args: ['/workspace/q3-sales'],
      env: {},
      enabled: true,
      isBuiltIn: false,
    },
  ];
  const serverTemplate = structuredClone(servers[0]);
  register('mcp', {
    list: () => ({ ...ok, servers }),
    fetchMarketplace: () => ({ ...ok, servers: [], categories: [] }),
    setEnabled: input => {
      const server = servers.find(item => item.id === object(input).id);
      if (server) server.enabled = Boolean(object(input).enabled);
      return { ...ok, servers };
    },
    testConnection: () => ({ success: false, error: desktopOnly(), tools: [] }),
    refreshBridge: () => ok,
    getFeishuCliStatus: () => ({ installed: false, authenticated: false }),
    create: input => {
      servers.push({
        ...structuredClone(serverTemplate),
        ...object(input),
        id: crypto.randomUUID(),
      });
      return { ...ok, servers };
    },
    update: (id, input) => {
      const server = servers.find(item => item.id === id);
      if (server) Object.assign(server, input);
      return { ...ok, servers };
    },
    delete: id => {
      const index = servers.findIndex(item => item.id === id);
      if (index >= 0) servers.splice(index, 1);
      return { ...ok, servers };
    },
  });
  register('quickActions', { list: () => ({ ...ok, actions: [] }) });
  register('skills', { getMarketplace: () => ({ ...ok, skills, hasMore: false }) });
}
