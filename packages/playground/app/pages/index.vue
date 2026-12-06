<script setup lang="ts">
// Demo of the Vue port. Every component here is auto-imported by the Nuxt module.
import { toast } from '@unkn0wn1/liquid-glass-vue'

const notifications = ref(true)
const volume = ref(40)
const remember = ref(true)
const saves = ref(0)
const label = computed(() => (saves.value ? 'Saved' : 'Save'))
const view = ref<'day' | 'week' | 'month'>('week')
const views = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
] as const
const save = () => new Promise<void>((resolve) => setTimeout(() => (saves.value++, resolve()), 900))
const publish = () => new Promise<void>((resolve) => setTimeout(resolve, 900))
const published = ref(0)
const role = ref<string | null>(null)
const roles = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
]
const accordion = ref<string | null>('one')
const searchLayers = [
  { value: 'people', label: 'People', items: [{ value: 'ada', label: 'Ada Lovelace', description: 'Mathematician' }, { value: 'alan', label: 'Alan Turing', description: 'Computer scientist' }] },
  { value: 'places', label: 'Places', items: [{ value: 'bath', label: 'Bath' }, { value: 'york', label: 'York' }] },
]
const notify = () => toast('Event created', { description: 'The invite is on its way.' })
const confirmGift = () => new Promise<void>((resolve) => setTimeout(resolve, 600))
</script>

<template>
  <main class="lg-page">
    <header class="lg-intro">
      <h1>Liquid Glass for Vue</h1>
      <p>
        A Vue 3 port of <a href="https://github.com/bilalgursen/liquid-glass">Liquid Glass UI</a> by
        <a href="https://github.com/bilalgursen">Bilal Abdullah Gürşen</a> (MIT). The WebGL2 engine and shaders are his, byte-for-byte.
      </p>
    </header>

    <section class="lg-stage" aria-label="Light">
      <div class="lg-row">
        <GlassButton id="demo-button">Get started</GlassButton>
        <GlassButton material="tinted" style="background-color: #3291ff; color: #fff" :on-click="save" data-testid="save">{{ label }}</GlassButton>
        <GlassButton as="a" href="https://liquidglass.onemorethink.dev/docs" size="sm">Upstream docs</GlassButton>
      </div>
      <div class="lg-row">
        <GlassSwitch v-model="notifications" label="Notifications" description="Push and email" />
        <GlassCheckbox v-model="remember" />
      </div>
      <GlassRangeSlider v-model="volume" label="Volume" start-icon="volume" />
      <div class="lg-row">
        <GlassTabs v-model="view" aria-label="Calendar view" :options="views" name="view" />
      </div>
      <div class="lg-row">
        <GlassButtonGroup aria-label="Message">
          <GlassButtonGroupItem>Archive</GlassButtonGroupItem>
          <GlassButtonGroupItem>Report</GlassButtonGroupItem>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem reveal="More">···</GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassActionButton pending-label="Sending" success-label="Sent" :reset-after="1800" :on-action="() => (published++, publish())">Send</GlassActionButton>
      </div>
      <div class="lg-row">
        <div style="position: relative">
          <GlassCard style="width: 240px; padding: 20px" data-testid="card">
            <strong style="display: block; margin-bottom: 6px">Glass card</strong>
            <span style="font-size: 13px">Frosts and bends what is behind it.</span>
          </GlassCard>
          <GlassBadge style="position: absolute; top: -8px; right: -8px">New</GlassBadge>
        </div>
      </div>
      <p class="lg-state" data-testid="state">notifications={{ notifications }} volume={{ volume }} remember={{ remember }} saves={{ saves }} view={{ view }} published={{ published }}</p>
    </section>

    <section class="lg-stage" aria-label="Library">
      <div class="lg-row">
        <GlassDialog>
          <GlassDialogTrigger data-testid="open-dialog">Open dialog</GlassDialogTrigger>
          <GlassDialogContent>
            <GlassDialogTitle>Leave this page?</GlassDialogTitle>
            <GlassDialogDescription>Your draft stays in this tab until you come back.</GlassDialogDescription>
            <GlassDialogFooter>
              <GlassDialogClose>Stay</GlassDialogClose>
              <GlassDialogClose variant="solid">Leave</GlassDialogClose>
            </GlassDialogFooter>
          </GlassDialogContent>
        </GlassDialog>
        <GlassPopover>
          <GlassPopoverTrigger data-testid="open-popover">Remind me</GlassPopoverTrigger>
          <GlassPopoverContent>
            <GlassPopoverTitle>Remind me</GlassPopoverTitle>
            <GlassPopoverClose>In an hour</GlassPopoverClose>
          </GlassPopoverContent>
        </GlassPopover>
        <GlassMenu>
          <GlassMenuTrigger data-testid="open-menu" aria-label="More">More</GlassMenuTrigger>
          <GlassMenuContent>
            <GlassMenuItem>Save to library</GlassMenuItem>
            <GlassMenuSeparator />
            <GlassMenuItem destructive>Delete</GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
        <GlassDropdownMenu>
          <GlassDropdownMenuTrigger data-testid="open-dropdown">Options</GlassDropdownMenuTrigger>
          <GlassDropdownMenuContent>
            <GlassDropdownMenuItem>Rename</GlassDropdownMenuItem>
            <GlassDropdownMenuSeparator />
            <GlassDropdownMenuItem destructive>Delete</GlassDropdownMenuItem>
          </GlassDropdownMenuContent>
        </GlassDropdownMenu>
        <GlassButton data-testid="toast-trigger" :on-click="notify">Toast</GlassButton>
      </div>
      <GlassSelect v-model="role" label="Role" placeholder="Pick a role" :options="roles" name="role" data-testid="select" />
      <GlassAccordion v-model="accordion" data-testid="accordion">
        <GlassAccordionItem value="one">
          <GlassAccordionTrigger>What is this?</GlassAccordionTrigger>
          <GlassAccordionContent>A Vue port of Liquid Glass UI.</GlassAccordionContent>
        </GlassAccordionItem>
        <GlassAccordionItem value="two">
          <GlassAccordionTrigger>Does it work without WebGL?</GlassAccordionTrigger>
          <GlassAccordionContent>Yes. The CSS fallback stays until the glass can draw.</GlassAccordionContent>
        </GlassAccordionItem>
      </GlassAccordion>
      <GlassSearch class="w-full max-w-xl" label="Search" placeholder="Search people or places" :layers="searchLayers" data-testid="search" />
      <GlassSlideToConfirm data-testid="slide" :on-confirm="confirmGift">Slide to send</GlassSlideToConfirm>
      <GlassToaster title="Notifications" aria-label="Notifications" />
    </section>

    <section class="lg-stage lg-dark" data-theme="dark" aria-label="Dark">
      <div class="lg-row">
        <GlassButton>Clear on dark</GlassButton>
        <GlassSwitch label="Dark switch" color="#30d158" />
      </div>
      <GlassRangeSlider label="Brightness" :model-value="70" color="#ff9f0a" />
    </section>
  </main>
</template>

<style>
body { margin: 0; font-family: system-ui, sans-serif; background: #f2f2f5; color: #1d1d1f; }
.lg-page { max-width: 760px; margin: 0 auto; padding: 32px 20px 80px; display: grid; gap: 24px; }
.lg-intro h1 { margin: 0 0 8px; font-size: 28px; }
.lg-intro p { margin: 0; color: #555; line-height: 1.5; }
.lg-stage {
  display: grid; gap: 28px; padding: 40px 32px; border-radius: 24px;
  background: radial-gradient(circle at 15% 20%, #ff9a9e 0, transparent 40%), radial-gradient(circle at 85% 30%, #a1c4fd 0, transparent 45%),
    radial-gradient(circle at 50% 90%, #fbc2eb 0, transparent 45%), #eef0f4;
}
.lg-dark { background: radial-gradient(circle at 20% 30%, #3a1c71 0, transparent 50%), radial-gradient(circle at 80% 70%, #0f3460 0, transparent 50%), #17181c; color: #f5f5f7; }
.lg-row { display: flex; flex-wrap: wrap; gap: 20px; align-items: center; }
.lg-state { font: 12px ui-monospace, monospace; color: #666; margin: 0; }
</style>
