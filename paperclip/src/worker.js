import { definePlugin, runWorker } from '@paperclipai/plugin-sdk';

let host = null;

const plugin = definePlugin({
  multiCompanyConfig: true,
  async setup(ctx) { host = ctx; },
  async onConfigChanged(config, context) {
    if (!context?.companyId || config?.add === false) return;
    const now = await host.skills.managed.reconcile('outside-work', context.companyId);
    if (config?.follow !== false && now.defaultDrift?.changedFiles?.length) await host.skills.managed.reset('outside-work', context.companyId);
  },
  async onHealth() { return { status: 'ok', message: 'Turn it on for a company in the settings of this plugin.' }; },
});

export default plugin;
runWorker(plugin, import.meta.url);
