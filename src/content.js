// Docs content. Every `code` string is JSX; build.mjs compiles it so the preview
// and the Code tab come from the same source.
export const groups = ['Getting started', 'Forms', 'Navigation', 'Feedback'];

export const pages = [
  {
    slug: 'introduction', name: 'Introduction', group: 'Getting started', kind: 'doc',
    desc: 'Simple is a calm, pill-shaped component set for products with AI agents in them. These pages cover the base components, from Input to Spinner, with live previews you can try in light and dark.',
  },
  {
    slug: 'installation', name: 'Installation', group: 'Getting started', kind: 'doc',
    desc: 'Load the tokens, the stylesheet and the bundle, then read components from window.SimpleDS. React 18 is the only dependency.',
  },

  // ───────────────────────── Forms
  {
    slug: 'input', name: 'Input', group: 'Forms',
    desc: 'A single-line text field in the pill shape, with an optional label, leading icon, trailing suffix, and hint or error message.',
    hero: `function Example() {
  const [email, setEmail] = React.useState('');
  const invalid = email.length > 0 && !email.includes('@');
  return (
    <div style={{ width: 320 }}>
      <Input
        label="Work email"
        type="email"
        placeholder="nadia@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        hint="We send the invite here."
        error={invalid ? 'Enter a valid email address' : false}
        required
      />
    </div>
  );
}`,
    when: ['Short, free-form answers: a name, an email, an amount.', 'Search over a list or table, with a MagnifyingGlass icon.'],
    whenNot: ['Answers longer than one line; use Textarea.', 'Picking from a known list; use Dropdown or Radio.'],
    examples: [
      { title: 'Sizes', desc: 'sm (32px) for toolbars and table filters, md (40px) for forms, lg (48px) for mobile.', code: `<div className="dx-col">
  <Input size="sm" placeholder="Small · 32px" icon={<Icons.MagnifyingGlass />} />
  <Input size="md" placeholder="Medium · 40px" icon={<Icons.MagnifyingGlass />} />
  <Input size="lg" placeholder="Large · 48px" icon={<Icons.MagnifyingGlass />} />
</div>` },
      { title: 'Suffix', desc: 'Units and currencies go in the suffix, never in the value.', code: `<div className="dx-col">
  <Input label="Amount" type="number" defaultValue="1250" suffix="EUR" />
  <Input label="Search" placeholder="Search runs" icon={<Icons.MagnifyingGlass />} suffix={<kbd className="dx-kbd">⌘K</kbd>} />
</div>` },
      { title: 'States', desc: 'Error replaces the hint with the message; disabled fades the fill.', code: `<div className="dx-col">
  <Input label="Error" defaultValue="nadia@" error="Enter a valid email address" />
  <Input label="Disabled" defaultValue="Read only" disabled />
</div>` },
    ],
    props: ['InputProps', 'FieldBase'],
    keyboard: [['Tab', 'Moves focus into and out of the field.']],
    a11y: ['The label is tied to the input with a generated id.', 'An error sets aria-invalid and links the message with aria-describedby.', 'Search fields without a visible label still need a placeholder that names what is searched.'],
    related: ['textarea', 'dropdown'],
  },
  {
    slug: 'textarea', name: 'Textarea', group: 'Forms',
    desc: 'A multi-line text field with the same label, hint and error as Input, and an optional live character counter.',
    hero: `<div style={{ width: 360 }}>
  <Textarea
    label="Instructions for the agent"
    placeholder="Summarise every unread thread from finance and draft replies."
    hint="Plain language works best."
    maxLength={200}
    rows={4}
  />
</div>`,
    when: ['Answers that can run past one line: notes, prompts, feedback.', 'A message the person will read back before sending.'],
    whenNot: ['A single word or number; use Input.', 'Rich text with formatting.'],
    examples: [
      { title: 'Counter', desc: 'maxLength shows a live "12 / 200" counter in the corner.', code: `<Textarea label="Bio" defaultValue="Product designer in Jakarta." maxLength={120} rows={3} />` },
      { title: 'States', desc: 'Error and disabled match Input.', code: `<div className="dx-col">
  <Textarea label="Error" defaultValue="Too short" error="Write at least 20 characters" rows={2} />
  <Textarea label="Disabled" defaultValue="Locked while the agent runs" disabled rows={2} />
</div>` },
    ],
    props: ['TextareaProps', 'FieldBase'],
    keyboard: [['Tab', 'Moves focus out of the field.'], ['Enter', 'Adds a new line.']],
    a11y: ['The counter is announced politely as the limit nears.', 'Labels and errors work the same way as Input.'],
    related: ['input'],
  },
  {
    slug: 'dropdown', name: 'Dropdown', group: 'Forms',
    desc: 'A select that opens a menu of options, for one value or several, as a form field that matches Input or as a filter pill for tables and lists.',
    hero: `function Example() {
  const [owner, setOwner] = React.useState('nadia');
  return (
    <div style={{ width: 300 }}>
      <Dropdown
        label="Owner"
        value={owner}
        onChange={setOwner}
        options={[
          { value: 'nadia', label: 'Nadia Putri', icon: <Icons.User /> },
          { value: 'arif', label: 'Arif Hakim', icon: <Icons.User /> },
          { value: 'agent', label: 'Inbox agent', icon: <Icons.Robot /> },
          { value: 'ops', label: 'Ops team', icon: <Icons.UsersThree />, disabled: true },
        ]}
      />
    </div>
  );
}`,
    when: ['Picking one value from five or more options.', 'Filtering a table or list by one field.'],
    whenNot: ['Two to four options that should all stay visible; use Radio or Tabs.', 'Actions; a menu of commands is not a select.'],
    examples: [
      { title: 'Filter', desc: 'The filter variant is a bordered pill with no field label, for tables.', code: `function Example() {
  const [stage, setStage] = React.useState(['won']);
  return (
    <div className="dx-row">
      <Dropdown variant="filter" placeholder="Date" icon={<Icons.CalendarPlus />}
        options={[{ value: '7', label: 'Last 7 days' }, { value: '30', label: 'Last 30 days' }]} />
      <Dropdown variant="filter" multiple placeholder="Stage" value={stage} onChange={setStage}
        options={[{ value: 'won', label: 'Won' }, { value: 'lost', label: 'Lost' }, { value: 'open', label: 'Open' }]} />
    </div>
  );
}` },
      { title: 'Multiple', desc: 'Options get checkboxes and the menu stays open while picking. The trigger reads "2 selected".', code: `<div style={{ width: 300 }}>
  <Dropdown label="Notify" multiple placeholder="Choose channels" defaultValue={['email', 'slack']}
    options={[{ value: 'email', label: 'Email' }, { value: 'slack', label: 'Slack' }, { value: 'sms', label: 'SMS' }]} />
</div>` },
      { title: 'States', desc: 'Error and disabled match Input.', code: `<div className="dx-col">
  <Dropdown label="Country" placeholder="Select a country" error="Choose a country to continue"
    options={[{ value: 'id', label: 'Indonesia' }, { value: 'sg', label: 'Singapore' }]} />
  <Dropdown label="Plan" defaultValue="pro" disabled options={[{ value: 'pro', label: 'Pro' }]} />
</div>` },
    ],
    props: ['DropdownProps', 'DropdownOption', 'FieldBase'],
    keyboard: [['ArrowDown / ArrowUp', 'Opens the menu, then moves through options.'], ['Enter / Space', 'Opens the menu or picks the active option.'], ['Home / End', 'Jumps to the first or last option.'], ['Escape', 'Closes the menu and keeps focus on the trigger.']],
    a11y: ['Focus stays on the trigger; the active option is announced with aria-activedescendant.', 'Disabled options are skipped by the keyboard.', 'The filter variant has no visible label, so its placeholder must name the field.'],
    related: ['input', 'chip', 'radio'],
  },
  {
    slug: 'chip', name: 'Chip', group: 'Forms',
    desc: 'A small pill for quick filters and for showing chosen values, in two sizes.',
    hero: `function Example() {
  const all = ['Send', 'Food', 'Transport', 'Bills', 'Salary'];
  const [on, setOn] = React.useState(['Food']);
  const toggle = (c) => setOn(on.includes(c) ? on.filter((x) => x !== c) : [...on, c]);
  return (
    <div className="dx-row">
      {all.map((c) => (
        <Chip key={c} selected={on.includes(c)} onClick={() => toggle(c)}>{c}</Chip>
      ))}
    </div>
  );
}`,
    when: ['Quick filters above a list, where several can be on at once.', 'Values someone picked: recipients, tags, assignees.'],
    whenNot: ['Actions; use Button.', 'Status; use StatusPill.'],
    examples: [
      { title: 'Removable', desc: 'onRemove adds an X button for chosen values.', code: `function Example() {
  const [to, setTo] = React.useState(['Nadia', 'Arif', 'Finance team']);
  return (
    <div className="dx-row">
      {to.map((n) => <Chip key={n} onRemove={() => setTo(to.filter((x) => x !== n))}>{n}</Chip>)}
      {to.length === 0 && <Button size="sm" variant="ghost" onClick={() => setTo(['Nadia', 'Arif', 'Finance team'])}>Reset</Button>}
    </div>
  );
}` },
      { title: 'Sizes and states', desc: 'sm is 28px, md is 32px. Selected chips get a check.', code: `<div className="dx-col">
  <div className="dx-row">
    <Chip onClick={() => {}}>Default</Chip>
    <Chip onClick={() => {}} selected>Selected</Chip>
    <Chip onClick={() => {}} disabled>Disabled</Chip>
  </div>
  <div className="dx-row">
    <Chip size="sm" onClick={() => {}}>Small</Chip>
    <Chip size="sm" onClick={() => {}} selected>Selected</Chip>
    <Chip size="sm" icon={<Icons.Globe />} href="#chip">Source link</Chip>
  </div>
</div>` },
    ],
    props: ['ChipProps'],
    keyboard: [['Tab', 'Moves between chips.'], ['Enter / Space', 'Toggles a filter chip.'], ['Backspace / Delete', 'Removes a removable chip.']],
    a11y: ['Filter chips are toggle buttons with aria-pressed.', 'The remove button is named "Remove <label>".'],
    related: ['dropdown', 'tabs'],
  },
  {
    slug: 'checkbox', name: 'Checkbox', group: 'Forms',
    desc: 'A square box for turning options on or off, alone or in a list, with an indeterminate state for "some selected".',
    hero: `function Example() {
  const [s, setS] = React.useState({ email: true, slack: false, sms: false });
  const vals = Object.values(s);
  const all = vals.every(Boolean), some = vals.some(Boolean);
  const set = (k) => (v) => setS({ ...s, [k]: v });
  return (
    <div className="dx-col" style={{ gap: 12 }}>
      <Checkbox label="All channels" checked={all} indeterminate={some && !all}
        onChange={(v) => setS({ email: v, slack: v, sms: v })} />
      <div className="dx-col" style={{ gap: 12, paddingLeft: 32 }}>
        <Checkbox label="Email" checked={s.email} onChange={set('email')} />
        <Checkbox label="Slack" checked={s.slack} onChange={set('slack')} />
        <Checkbox label="SMS" checked={s.sms} onChange={set('sms')} />
      </div>
    </div>
  );
}`,
    when: ['Several independent options that can all be on.', 'Agreeing to terms before a step.'],
    whenNot: ['A setting that takes effect at once; use Switch.', 'One choice out of several; use Radio.'],
    examples: [
      { title: 'With description', desc: 'Helper text sits under the label.', code: `<Checkbox label="Let the agent send replies" description="It still asks before anything over $500." defaultChecked />` },
      { title: 'Disabled', desc: 'Both states fade.', code: `<div className="dx-col" style={{ gap: 12 }}>
  <Checkbox label="Disabled" disabled />
  <Checkbox label="Disabled, checked" disabled defaultChecked />
</div>` },
    ],
    props: ['CheckboxProps'],
    keyboard: [['Space', 'Toggles the checkbox.'], ['Tab', 'Moves to the next checkbox.']],
    a11y: ['A native input sits under the drawn box, so forms and screen readers work as usual.', 'Indeterminate is announced as "mixed".'],
    related: ['switch', 'radio'],
  },
  {
    slug: 'radio', name: 'Radio', group: 'Forms',
    desc: 'Round buttons for one choice out of a short list, usually through RadioGroup.',
    hero: `function Example() {
  const [plan, setPlan] = React.useState('team');
  return (
    <RadioGroup
      label="Plan"
      value={plan}
      onChange={setPlan}
      options={[
        { value: 'solo', label: 'Solo', description: 'One seat, one agent.' },
        { value: 'team', label: 'Team', description: 'Up to 20 seats and shared agents.' },
        { value: 'org', label: 'Organization', description: 'Talk to sales.', disabled: true },
      ]}
    />
  );
}`,
    when: ['Two to five options where people should see all of them.', 'A choice with a description under each option.'],
    whenNot: ['Many options; use Dropdown.', 'Switching views; use Tabs.'],
    examples: [
      { title: 'Row', desc: 'direction="row" for two or three short labels.', code: `<RadioGroup label="Billing" direction="row" defaultValue="month"
  options={[{ value: 'month', label: 'Monthly' }, { value: 'year', label: 'Yearly' }]} />` },
      { title: 'Single Radio', desc: 'Radio on its own, when you lay out the group yourself.', code: `<div className="dx-col" style={{ gap: 12 }}>
  <Radio name="r1" value="a" label="Option A" defaultChecked />
  <Radio name="r1" value="b" label="Option B" />
</div>` },
    ],
    props: ['RadioGroupProps', 'RadioOption', 'RadioProps'],
    keyboard: [['Arrow keys', 'Move and select within the group.'], ['Tab', 'Enters the group on the selected option and leaves it.']],
    a11y: ['RadioGroup renders a radiogroup named by its label.', 'Disabled options are skipped by the arrows.'],
    related: ['checkbox', 'dropdown', 'tabs'],
  },
  {
    slug: 'switch', name: 'Switch', group: 'Forms',
    desc: 'A toggle for a setting that takes effect at once, in two sizes.',
    hero: `function Example() {
  const [auto, setAuto] = React.useState(true);
  return (
    <div className="dx-col" style={{ width: '100%', maxWidth: 340 }}>
      <Switch label="Auto-approve small payments" description={auto ? 'Payments under $50 go out without asking.' : 'Every payment waits for you.'}
        checked={auto} onChange={setAuto} />
      <Switch label="Daily digest" description="A summary at 8:00 every morning." />
    </div>
  );
}`,
    when: ['A setting that applies the moment it changes.'],
    whenNot: ['Choices that only apply after Save; use Checkbox.'],
    examples: [
      { title: 'Sizes', desc: 'sm is 28×16, md is 36×20.', code: `<div className="dx-col" style={{ gap: 12 }}>
  <Switch label="Medium" defaultChecked />
  <Switch label="Small" size="sm" defaultChecked />
</div>` },
      { title: 'Disabled', desc: '', code: `<div className="dx-col" style={{ gap: 12 }}>
  <Switch label="Disabled" disabled />
  <Switch label="Disabled, on" disabled defaultChecked />
</div>` },
    ],
    props: ['SwitchProps'],
    keyboard: [['Space', 'Toggles the switch.']],
    a11y: ['Renders role="switch" with aria-checked.', 'A switch without a visible label needs aria-label.'],
    related: ['checkbox'],
  },

  // ───────────────────────── Navigation
  {
    slug: 'tabs', name: 'Tabs', group: 'Navigation',
    desc: 'Switches between views of the same content, as a segmented control or as underlined line tabs. The indicator slides on a soft spring.',
    hero: `function Example() {
  const [tab, setTab] = React.useState('all');
  return (
    <div className="dx-col" style={{ width: 380 }}>
      <Tabs label="Transactions" block value={tab} onChange={setTab}
        items={[{ value: 'all', label: 'All' }, { value: 'in', label: 'Money in' }, { value: 'out', label: 'Money out' }]} />
      <p className="dx-muted">Showing {tab === 'all' ? 'every transaction' : tab === 'in' ? 'incoming payments' : 'outgoing payments'}.</p>
    </div>
  );
}`,
    when: ['Two to four views of the same thing, side by side in importance.', 'Sections of a page or panel: Overview, Runs, Files.'],
    whenNot: ['Moving to a different page; use navigation links.', 'A form choice; use Radio.'],
    examples: [
      { title: 'Line', desc: 'Underlined tabs for page sections, with optional counts.', code: `<Tabs variant="line" label="Agent" defaultValue="runs"
  items={[
    { value: 'overview', label: 'Overview' },
    { value: 'runs', label: 'Runs', count: 12 },
    { value: 'files', label: 'Files', count: 3 },
    { value: 'logs', label: 'Logs', disabled: true },
  ]} />` },
      { title: 'Small, with icons', desc: 'size="sm" for toolbars.', code: `<Tabs size="sm" label="View"
  items={[
    { value: 'list', label: 'List', icon: <Icons.Equals /> },
    { value: 'board', label: 'Board', icon: <Icons.Files /> },
    { value: 'calendar', label: 'Calendar', icon: <Icons.CalendarPlus /> },
  ]} />` },
    ],
    props: ['TabsProps', 'TabItem'],
    keyboard: [['ArrowLeft / ArrowRight', 'Moves to the previous or next tab and selects it.'], ['Home / End', 'Selects the first or last tab.'], ['Tab', 'Leaves the tab list.']],
    a11y: ['Renders tablist and tab roles with aria-selected.', 'Pass label to name the tab list.', 'Disabled tabs are skipped by the arrows.'],
    motion: 'The indicator moves with duration-slow (320ms) on ease-spring, cubic-bezier(0.32, 0.72, 0, 1). Under reduced motion it jumps.',
    related: ['chip', 'radio'],
  },

  // ───────────────────────── Feedback
  {
    slug: 'banner', name: 'Banner', group: 'Feedback',
    desc: 'An inline callout for errors, warnings, info and success, with an optional title, actions and close button. Also exported as Alert.',
    hero: `function Example() {
  const [open, setOpen] = React.useState(true);
  if (!open) return <Button size="sm" variant="secondary" onClick={() => setOpen(true)}>Show banner again</Button>;
  return (
    <div style={{ width: 460 }}>
      <Banner status="warning" title="The agent paused" onClose={() => setOpen(false)}
        action={<><Button size="sm" variant="secondary">Review</Button><Button size="sm" variant="ghost">Dismiss</Button></>}>
        It needs your approval to send three replies to external addresses.
      </Banner>
    </div>
  );
}`,
    when: ['Something on this page needs attention and should stay until handled.'],
    whenNot: ['Feedback after an action that goes away by itself; use Toast.', 'Field errors; use the error prop on the field.'],
    examples: [
      { title: 'Tones', desc: 'Each tone has its own mark: WarningOctagon, Warning, Info, CheckCircle.', code: `<div className="dx-col" style={{ width: 460 }}>
  <Banner status="error" title="Payment failed">The card was declined. Try another one.</Banner>
  <Banner status="warning" title="Storage almost full">You have used 92% of 10 GB.</Banner>
  <Banner status="info" title="New model available">Switch in Settings when you're ready.</Banner>
  <Banner status="success" title="Import finished">2,410 contacts were added.</Banner>
</div>` },
      { title: 'Tinted', desc: 'appearance="tinted" colours the whole callout.', code: `<div className="dx-col" style={{ width: 460 }}>
  <Banner appearance="tinted" status="error" title="Payment failed">The card was declined.</Banner>
  <Banner appearance="tinted" status="info" title="Heads up">Runs are slower during the upgrade.</Banner>
</div>` },
    ],
    props: ['BannerProps'],
    keyboard: [['Tab', 'Reaches the actions and the close button.']],
    a11y: ['Error and warning use role="alert"; info and success use role="status".', 'The close button is named "Dismiss".'],
    related: ['toast'],
  },
  {
    slug: 'toast', name: 'Toast', group: 'Feedback',
    desc: 'A short pill-shaped message that slides in after an action, stacks with others and closes by itself. Mount Toaster once, then call toast() from anywhere.',
    hero: `function Example() {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  return (
    <div className="dx-row">
      <Button size="sm" variant="secondary" onClick={() => toast.success('Changes saved')}>Success</Button>
      <Button size="sm" variant="secondary" onClick={() => toast.error('Could not reach the server')}>Error</Button>
      <Button size="sm" variant="secondary" onClick={() => toast.promise(wait(1600), { loading: 'Saving changes', success: 'Changes saved', error: 'Could not save' })}>Promise</Button>
      <Button size="sm" variant="secondary" onClick={() => toast.undo('Archived 24 newsletters', { onUndo: () => {} })}>Undo</Button>
    </div>
  );
}`,
    when: ['Confirming an action that just happened.', 'Progress of something saving in the background.'],
    whenNot: ['Errors people must act on before going on; use Banner or the field error.', 'Long text; keep it to one line plus a short description.'],
    examples: [
      { title: 'Description and action', desc: 'The action is a small pill; clicking it also closes the toast.', code: `<div className="dx-row">
  <Button size="sm" variant="secondary" onClick={() => toast.success('File uploaded', { description: 'report-final.pdf is ready to share.' })}>Description</Button>
  <Button size="sm" variant="secondary" onClick={() => toast('Item archived', { action: { label: 'View', run: () => {} } })}>Action</Button>
  <Button size="sm" variant="ghost" onClick={() => toast.dismiss()}>Dismiss all</Button>
</div>` },
      { title: 'Static', desc: 'Toast renders one message in place, for documentation or a custom stack.', code: `<div className="dx-col">
  <Toast message="Message sent" state="success" />
  <Toast message="Syncing inbox" state="pending" />
  <Toast message="Archived 24 newsletters" description="They're in the Archive folder." />
</div>` },
    ],
    props: ['ToastOptions', 'ToasterProps', 'ToastProps'],
    api: `toast(message, options?)        // returns an id
toast.success | error | warning | info | loading(message, options?)
toast.promise(promise, { loading, success, error })
toast.undo(message, { onUndo, duration?, undoLabel? })
toast.dismiss(id?)              // one, or all when no id`,
    keyboard: [['Tab', 'Focus on the stack fans it out and pauses the timers.'], ['Escape', 'Closes the focused toast.']],
    a11y: ['The Toaster is a polite live region, so new messages are read out without moving focus.', 'Timers pause on hover, focus and when the browser tab is hidden.'],
    motion: 'Toasts slide in with duration-slow on ease-spring; icons pop in with ease-overshoot. Reduced motion swaps both for a fade.',
    related: ['banner', 'spinner'],
  },
  {
    slug: 'tooltip', name: 'Tooltip', group: 'Feedback',
    desc: 'A small dark label that explains an icon or control on hover or focus.',
    hero: `<div className="dx-row" style={{ gap: 24, padding: '40px 0' }}>
  <Tooltip content="Copy link"><IconButton label="Copy link" icon={<Icons.Copy />} /></Tooltip>
  <Tooltip content="Download CSV" side="bottom"><IconButton label="Download CSV" icon={<Icons.DownloadSimple />} /></Tooltip>
  <Tooltip content="Runs again with the same input" side="right"><Button variant="secondary" icon={<Icons.ArrowsClockwise />}>Retry</Button></Tooltip>
</div>`,
    when: ['Naming an icon-only button.', 'A short hint that is nice to have.'],
    whenNot: ['Information people need to finish a task.', 'Links or buttons; tooltips are not interactive.'],
    examples: [
      { title: 'Sides', desc: 'top (default), bottom, left or right, 8px from the trigger.', code: `<div className="dx-row" style={{ gap: 16, padding: '40px 64px' }}>
  {['top', 'bottom', 'left', 'right'].map((s) => (
    <Tooltip key={s} content={'On the ' + s} side={s} defaultOpen={s === 'top'}>
      <Button size="sm" variant="secondary">{s}</Button>
    </Tooltip>
  ))}
</div>` },
    ],
    props: ['TooltipProps'],
    keyboard: [['Tab', 'Focus shows the tooltip at once.'], ['Escape', 'Hides it.']],
    a11y: ['The trigger gets aria-describedby pointing at the tooltip while it is open.', 'Every IconButton without visible text should repeat its label in a tooltip.'],
    related: ['spinner'],
  },
  {
    slug: 'skeleton', name: 'Skeleton', group: 'Feedback',
    desc: 'Grey placeholders that hold the shape of content while it loads, with a slow shimmer.',
    hero: `function Example() {
  const [ready, setReady] = React.useState(false);
  return (
    <div className="dx-col" style={{ width: 360 }}>
      <div className="dx-card">
        {ready ? (
          <div className="dx-row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
            <div className="dx-ava">NP</div>
            <div><b>Nadia Putri</b><p className="dx-muted" style={{ margin: '4px 0 0' }}>Approved 3 replies and paused the payroll run until Friday.</p></div>
          </div>
        ) : (
          <div className="dx-row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
            <Skeleton variant="circle" />
            <div style={{ flex: 1 }}><Skeleton width="40%" height={16} /><Skeleton lines={2} /></div>
          </div>
        )}
      </div>
      <Button size="sm" variant="secondary" onClick={() => setReady(!ready)}>{ready ? 'Show loading' : 'Show content'}</Button>
    </div>
  );
}`,
    when: ['Content that takes more than about 300ms and has a known shape.'],
    whenNot: ['Short waits or actions; use Spinner.', 'Unknown layouts; a skeleton that does not match the content is worse than none.'],
    examples: [
      { title: 'Variants', desc: 'text (12px bars), circle (40px) and rect (80px block).', code: `<div className="dx-col" style={{ width: 320 }}>
  <Skeleton variant="rect" height={96} />
  <Skeleton lines={3} />
  <Skeleton variant="circle" />
</div>` },
    ],
    props: ['SkeletonProps'],
    keyboard: [],
    a11y: ['Skeletons are hidden from screen readers; mark the region aria-busy while it loads.'],
    motion: 'The shimmer runs on duration-ambient (1.6s). Under reduced motion it stays still.',
    related: ['spinner'],
  },
  {
    slug: 'spinner', name: 'Spinner', group: 'Feedback',
    desc: 'A small ring that turns while something is loading, in three sizes.',
    hero: `function Example() {
  const [busy, setBusy] = React.useState(false);
  const run = () => { setBusy(true); setTimeout(() => setBusy(false), 1800); };
  return (
    <div className="dx-row" style={{ gap: 24 }}>
      <Spinner size="sm" /><Spinner size="md" /><Spinner size="lg" />
      <Button variant="secondary" onClick={run} disabled={busy} icon={busy ? <Spinner size="sm" color="currentColor" /> : null}>
        {busy ? 'Syncing' : 'Sync now'}
      </Button>
    </div>
  );
}`,
    when: ['Short waits after an action, inside a button or next to a label.'],
    whenNot: ['Whole pages or lists with a known shape; use Skeleton.'],
    examples: [
      { title: 'With a label', desc: 'Pair it with text when the wait is not obvious.', code: `<span className="dx-row dx-muted" style={{ gap: 8 }}>
  <Spinner size="sm" /> Loading runs…
</span>` },
      { title: 'Colour', desc: 'Defaults to color-text-highlight; any CSS colour works.', code: `<div className="dx-row" style={{ gap: 24 }}>
  <Spinner size="lg" />
  <Spinner size="lg" color="var(--color-text-info)" />
  <Spinner size="lg" color="var(--color-text-primary)" />
</div>` },
    ],
    props: ['SpinnerProps'],
    keyboard: [],
    a11y: ['Renders role="status" with the label "Loading"; pass label to be specific.'],
    motion: 'One turn per duration-spin (800ms), ease-linear. Under reduced motion it slows down instead of stopping.',
    related: ['skeleton', 'toast'],
  },
];
