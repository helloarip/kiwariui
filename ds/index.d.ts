import type { ReactNode, MouseEventHandler, ChangeEvent } from 'react';

export interface ButtonProps {
  /** primary = black, one per screen; secondary = white tactile; ghost = no fill until hover; link = underlined inline text. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'link';
  /** sm = 32px, md = 40px (default). */
  size?: 'sm' | 'md';
  /** Extra classes; "is-hover" pins the hover look for documentation. */
  className?: string;
  /** Fill the container width. */
  block?: boolean;
  /** A 20px Phosphor icon before the label. */
  icon?: ReactNode;
  disabled?: boolean;
  type?: 'button' | 'submit';
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
}

export interface IconButtonProps {
  /** Accessible name and tooltip, e.g. "Back" or "Close". Required. */
  label: string;
  /** A Phosphor icon from Icons; sized 16 / 20 / 24px by the button size. Defaults to ArrowLeft. */
  icon?: ReactNode;
  /** Same looks as Button: primary (black), secondary (white tactile, default), ghost. */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** sm = 32px, md = 40px (default) square. */
  size?: 'sm' | 'md';
  disabled?: boolean;
  /** Extra classes; "is-hover" pins the hover look for documentation. */
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export interface StatusPillProps {
  /** completed = success, pending = warning, alert = alert ("Failed"), neutral = grey ("Draft"), info = blue ("Info"), highlight = purple ("New"). */
  status?: 'completed' | 'pending' | 'alert' | 'neutral' | 'info' | 'highlight';
  /** Overrides the default label. */
  children?: ReactNode;
  /** Replaces the status icon; false hides it. */
  icon?: ReactNode | false;
  /** plain = no fill: coloured icon and a dark 14px label, for tables and dense rows. */
  appearance?: 'pill' | 'plain';
  className?: string;
}

export declare const Button: (props: ButtonProps) => JSX.Element;
export declare const IconButton: (props: IconButtonProps) => JSX.Element;
export declare const StatusPill: (props: StatusPillProps) => JSX.Element;
interface FieldBase {
  /** Text label above the control. */
  label?: string;
  /** Grey helper line under the control. */
  hint?: string;
  /** true for the red state; a string also replaces the hint with this message. */
  error?: boolean | string;
  required?: boolean;
  disabled?: boolean;
  /** Fill the container width (default true). */
  block?: boolean;
  id?: string;
  name?: string;
  /** Extra classes on the control box; "is-hover" and "is-focus" pin those looks for documentation. */
  className?: string;
}

export interface InputProps extends FieldBase {
  type?: 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url';
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /** sm = 32px, md = 40px (default), lg = 48px. */
  size?: 'sm' | 'md' | 'lg';
  /** A leading Phosphor icon, e.g. Icons.MagnifyingGlass. */
  icon?: ReactNode;
  /** Trailing text or node, e.g. "EUR" or a keyboard hint. */
  suffix?: ReactNode;
}

export interface TextareaProps extends FieldBase {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  /** Visible rows before scrolling (default 4). */
  rows?: number;
  /** Shows a live "12 / 200" counter. */
  maxLength?: number;
}

export interface DropdownOption {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface DropdownProps extends FieldBase {
  options: DropdownOption[];
  /** Selected value, or an array of values when multiple. */
  value?: string | string[] | null;
  defaultValue?: string | string[] | null;
  onChange?: (value: string | string[]) => void;
  /** Checkbox list; the menu stays open while picking. */
  multiple?: boolean;
  placeholder?: string;
  /** field = looks like Input (default); filter = the tactile table-filter pill, no label. */
  variant?: 'field' | 'filter';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  /** Open on first render, for documentation. */
  defaultOpen?: boolean;
}

export interface ChipProps {
  children: ReactNode;
  /** Selected filter chip: near-black border and a check. */
  selected?: boolean;
  /** Makes it a toggle button (aria-pressed). */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Adds an X button; for chips that represent chosen values. */
  onRemove?: MouseEventHandler<HTMLButtonElement>;
  icon?: ReactNode;
  disabled?: boolean;
  /** sm = 28px, md = 32px (default). */
  size?: 'sm' | 'md';
  /** Renders a link chip, e.g. a source. */
  href?: string;
  target?: string;
  title?: string;
  className?: string;
}

export interface TabItem {
  value: string;
  label: string;
  icon?: ReactNode;
  /** Small count badge, e.g. 12. */
  count?: number;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** segmented = pill track (default); line = underlined tabs. */
  variant?: 'segmented' | 'line';
  /** sm or md (default). */
  size?: 'sm' | 'md';
  /** Stretch to the container width (segmented items share it equally). */
  block?: boolean;
  /** Accessible name for the tab list. */
  label?: string;
  className?: string;
}

export declare const Input: (props: InputProps) => JSX.Element;
export declare const Textarea: (props: TextareaProps) => JSX.Element;
export declare const Dropdown: (props: DropdownProps) => JSX.Element;
export declare const Chip: (props: ChipProps) => JSX.Element;
export declare const Tabs: (props: TabsProps) => JSX.Element;

/* ---------- Form controls ---------- */

export interface CheckboxProps {
  label?: ReactNode;
  /** Helper text under the label. */
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  /** Shows a dash: some, but not all, children are checked. */
  indeterminate?: boolean;
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  name?: string;
  value?: string;
  id?: string;
  className?: string;
}

export interface RadioProps {
  value: string;
  label?: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  name?: string;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export interface RadioOption { value: string; label: ReactNode; description?: ReactNode; disabled?: boolean; }

export interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Visible group label; also the accessible name. */
  label?: string;
  /** column (default) or row. */
  direction?: 'column' | 'row';
  disabled?: boolean;
  name?: string;
  className?: string;
}

export interface SwitchProps {
  label?: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  /** sm = 28x16, md = 36x20 (default). */
  size?: 'sm' | 'md';
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
}

/* ---------- Feedback ---------- */

export type FeedbackStatus = 'success' | 'warning' | 'alert' | 'info' | 'neutral' | 'highlight';

export type AlertTone = 'error' | 'warning' | 'info' | 'success';

export interface BannerProps {
  /** Tone; default warning. Each tone has its own Phosphor Bold mark: error WarningOctagon, warning Warning, info Info, success CheckCircle. "alert" is an older name for error. */
  status?: AlertTone | 'alert';
  /** Same as status (Kobra naming). */
  variant?: AlertTone;
  /** subtle = white card with a coloured mark (default); tinted = the whole callout in the tone colours. */
  appearance?: 'subtle' | 'tinted';
  title?: ReactNode;
  /** Description text. */
  children?: ReactNode;
  /** Buttons under the text, e.g. small secondary and ghost Buttons. */
  action?: ReactNode;
  /** Replaces the mark. */
  icon?: ReactNode;
  /** Shows a close button; the alert folds away before this is called. */
  onClose?: () => void;
  className?: string;
}

export interface AlertMarkProps { tone?: AlertTone; size?: number; className?: string; }

export type ToastState = 'pending' | 'success' | 'error' | 'warning' | 'info' | 'undone';

export interface ToastAction { label: string; run: (event: MouseEvent) => void; }

export interface ToastOptions {
  description?: string;
  state?: ToastState;
  /** A small pill button; clicking it also closes the toast. */
  action?: ToastAction;
  /** ms before it closes. Default 2400, 4000 with a description, 6000 with an action; 0 = stays. Pending never closes. */
  lifetime?: number;
  /** Pass an existing id to update that toast in place. */
  id?: string;
}

export type ToastMessage = string | ({ message: string } & ToastOptions);

export interface ToastApi {
  /** Shows a toast and returns its id. */
  (message: ToastMessage, options?: ToastOptions): string;
  success(message: ToastMessage, options?: ToastOptions): string;
  error(message: ToastMessage, options?: ToastOptions): string;
  warning(message: ToastMessage, options?: ToastOptions): string;
  info(message: ToastMessage, options?: ToastOptions): string;
  /** A pending toast with a spinner. */
  loading(message: ToastMessage, options?: ToastOptions): string;
  /** One toast that moves from loading to success or error. */
  promise<T>(promise: Promise<T>, messages: { loading: ToastMessage; success: ToastMessage | ((value: T) => ToastMessage); error: ToastMessage | ((error: unknown) => ToastMessage) }): Promise<T>;
  /** An action that already happened: Undo button and a shrinking time bar. */
  undo(message: string, options?: { description?: string; duration?: number; onUndo?: () => void; undoLabel?: string; undoneLabel?: string; id?: string }): string;
  /** Close one toast, or all when no id is given. */
  dismiss(id?: string): void;
}

export interface ToasterProps {
  /** Default top-center. */
  position?: 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end';
  className?: string;
}

export interface ToastProps {
  message: ReactNode;
  description?: ReactNode;
  state?: ToastState;
  action?: ToastAction | ReactNode;
  icon?: ReactNode;
  /** false turns off the blur-in text. */
  reveal?: boolean;
  className?: string;
}

export interface TooltipProps {
  /** Tooltip text; keep it to a few words. */
  content: ReactNode;
  /** One focusable element: Button, IconButton, a link. */
  children: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** ms before it shows on hover; default 300. Focus shows it at once. */
  delay?: number;
  defaultOpen?: boolean;
  className?: string;
}

export interface SkeletonProps {
  /** text = 12px bar (default), circle = 40px, rect = 80px block. */
  variant?: 'text' | 'circle' | 'rect';
  /** For text: number of lines; the last one is shorter. */
  lines?: number;
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  className?: string;
}

export interface SpinnerProps {
  /** sm = 16, md = 20 (default), lg = 24. */
  size?: 'sm' | 'md' | 'lg';
  /** Any CSS colour; default color-text-highlight (violet). */
  color?: string;
  /** Accessible label; default "Loading". */
  label?: string;
  className?: string;
}

export interface ModalProps {
  open: boolean;
  /** Called by Esc, the close button and a click on the backdrop. */
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Buttons, right-aligned: secondary first, primary last. */
  footer?: ReactNode;
  /** sm = 400, md = 520 (default), lg = 720 px wide. */
  size?: 'sm' | 'md' | 'lg';
  /** alertdialog for confirmations. */
  role?: 'dialog' | 'alertdialog';
  /** false: a backdrop click does not close it. */
  dismissible?: boolean;
  className?: string;
}

/* ---------- Data display ---------- */

export interface CardProps {
  title?: ReactNode;
  description?: ReactNode;
  /** Top-right slot, e.g. a ghost IconButton. */
  action?: ReactNode;
  children?: ReactNode;
  /** Bottom row with a divider. */
  footer?: ReactNode;
  /** sm = 16, md = 24 (default), none = 0 (for tables). */
  padding?: 'none' | 'sm' | 'md';
  as?: 'section' | 'div' | 'article';
  className?: string;
  /** A note under the card; the card then sits on a tray. */
  note?: ReactNode;
  noteAction?: ReactNode;
  /** aura = the soft pink-lavender-blue gradient tray. */
  noteTone?: 'neutral' | 'aura';
}

export interface AvatarProps {
  src?: string;
  /** Used for initials and the accessible name. */
  name?: string;
  /** xs 24, sm 32, md 40 (default), lg 48. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  status?: 'online' | 'away' | 'busy' | 'offline';
  className?: string;
}

export interface AvatarGroupProps {
  /** Show this many, then a +N avatar. */
  max?: number;
  size?: AvatarProps['size'];
  children: ReactNode;
  className?: string;
}

export interface TableColumn<Row = any> {
  key: string;
  header: ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: number | string;
  /** Custom cell; default shows row[key]. */
  render?: (row: Row) => ReactNode;
  /** Click the header to sort asc, desc, off. */
  sortable?: boolean;
  sortValue?: (row: Row) => string | number;
}

export interface TableProps<Row = any> {
  columns: TableColumn<Row>[];
  rows: Row[];
  /** Property name or function giving a stable key. */
  rowKey?: string | ((row: Row) => string | number);
  onRowClick?: (row: Row) => void;
  /** Row height: sm 36, md 44 (default), lg 56. */
  density?: 'sm' | 'md' | 'lg';
  defaultSort?: { key: string; dir: 'asc' | 'desc' };
  /** Shown when rows is empty. */
  empty?: ReactNode;
  /** Bottom bar, e.g. a count and Pagination. */
  footer?: ReactNode;
  /** Screen-reader caption. */
  caption?: string;
  className?: string;
}

/* ---------- Navigation ---------- */

export interface PaginationProps {
  total: number;
  /** Default 10. */
  pageSize?: number;
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
  /** compact = "Showing 1-8 of 32" with arrows (default); pages = numbered buttons. */
  variant?: 'compact' | 'pages';
  className?: string;
}

export interface SidebarSectionProps {
  /** Small uppercase heading. */
  label?: string;
  children: ReactNode;
  className?: string;
}

export interface SidebarItemProps {
  /** A 20px Phosphor icon. */
  icon?: ReactNode;
  children: ReactNode;
  active?: boolean;
  /** Renders a link; otherwise a button. */
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  /** Small neutral count on the right. */
  count?: number;
  disabled?: boolean;
  /** "is-hover" pins the hover look for documentation. */
  className?: string;
}

export interface BreadcrumbItem { label: ReactNode; href?: string; onClick?: MouseEventHandler<HTMLElement>; }

export interface BreadcrumbProps {
  /** The last item is the current page. */
  items: BreadcrumbItem[];
  /** Collapse the middle into "…" beyond this many. */
  maxItems?: number;
  className?: string;
}

export declare const Checkbox: (props: CheckboxProps) => JSX.Element;
export declare const Radio: (props: RadioProps) => JSX.Element;
export declare const RadioGroup: (props: RadioGroupProps) => JSX.Element;
export declare const Switch: (props: SwitchProps) => JSX.Element;
export declare const Banner: (props: BannerProps) => JSX.Element;
/** Same component as Banner, under the name Kobra and shadcn use. */
export declare const Alert: (props: BannerProps) => JSX.Element;
/** The shape-coded mark on its own. */
export declare const AlertMark: (props: AlertMarkProps) => JSX.Element;
/** The pill on its own, for static layouts. Use toast() with Toaster in apps. */
export declare const Toast: (props: ToastProps) => JSX.Element;
/** Mount once; renders toasts made with toast(). */
export declare const Toaster: (props: ToasterProps) => JSX.Element;
export declare const toast: ToastApi;
export declare const Tooltip: (props: TooltipProps) => JSX.Element;
export declare const Skeleton: (props: SkeletonProps) => JSX.Element;
export declare const Spinner: (props: SpinnerProps) => JSX.Element;
export declare const Modal: (props: ModalProps) => JSX.Element | null;
export declare const Card: (props: CardProps) => JSX.Element;
export declare const Avatar: (props: AvatarProps) => JSX.Element;
export declare const AvatarGroup: (props: AvatarGroupProps) => JSX.Element;
export declare const Table: <Row = any>(props: TableProps<Row>) => JSX.Element;
export declare const Pagination: (props: PaginationProps) => JSX.Element;
export declare const SidebarSection: (props: SidebarSectionProps) => JSX.Element;
export declare const SidebarItem: (props: SidebarItemProps) => JSX.Element;
export declare const Breadcrumb: (props: BreadcrumbProps) => JSX.Element;

/* ---------- AI agent ---------- */

export interface Agent { name: string; role?: string; /** Image for the agent's Avatar; initials otherwise. */ avatar?: string; }

export interface ThinkingStep { id?: string; label: ReactNode; detail?: ReactNode; status?: 'done' | 'active' | 'pending'; /** A 20px Phosphor icon in place of the dot. */ icon?: ReactNode; tone?: ToolCallProps['tone']; }
export interface ThinkingStateProps {
  status?: 'thinking' | 'done';
  /** Steps so far; while thinking, the last one is active unless a status is given. */
  steps?: ThinkingStep[];
  /** ms, for "Thought for 4.4s". */
  duration?: number;
  label?: string;
  doneLabel?: string;
  defaultOpen?: boolean;
  /** Fold the steps away when done; default true. */
  autoCollapse?: boolean;
  className?: string;
}

export interface ToolCallProps {
  /** A readable name, e.g. "Search invoices". */
  name: string;
  /** Category colour of the icon. */
  tone?: 'neutral' | 'blue' | 'red' | 'violet' | 'green' | 'orange';
  status?: 'running' | 'success' | 'error';
  /** One line, e.g. the main argument. */
  summary?: string;
  /** ms */
  duration?: number;
  input?: unknown;
  output?: unknown;
  error?: unknown;
  icon?: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export type ApprovalStatus = 'pending' | 'approved' | 'processing' | 'done' | 'rejected' | 'editing' | 'sent' | 'discarded';
export interface ApprovalRequestProps {
  /** The action, e.g. "Pay invoice INV-2041 to Figma". */
  title: ReactNode;
  /** Its name makes the eyebrow: "Finance agent wants to". */
  agent?: Agent;
  description?: ReactNode;
  /** Label and value rows in the white card. */
  details?: { label: ReactNode; value: ReactNode }[];
  /** Shown as a tinted pill while pending: low (green), medium (orange), high (red). */
  risk?: 'low' | 'medium' | 'high';
  /** Draft-message mode (prefer the DraftMessage component): To, Subject and the body, editable before sending. */
  message?: { to: ReactNode; subject: ReactNode; body: string; maxLength?: number };
  /** Hold the primary button to approve. Default: true when risk is "high". */
  hold?: boolean;
  /** How long Approve must be held; default 800. */
  holdMs?: number;
  /** Control the state, or leave it out and let the card move itself. */
  status?: ApprovalStatus;
  onStatusChange?: (status: ApprovalStatus) => void;
  /** Return a Promise to show Processing, then Done when it resolves. If it rejects, the card returns to pending (or editing) with the error under the card. In message mode it receives the final text. */
  onApprove?: (text?: string) => void | Promise<unknown>;
  onReject?: () => void;
  /** Message mode: shows "Undo send" next to "Sent just now". */
  onUndo?: () => void;
  approveLabel?: string;
  rejectLabel?: string;
  editLabel?: string;
  sendEditedLabel?: string;
  /** Processing footer text, e.g. "Paying Figma…". */
  processingLabel?: string;
  processingPill?: string;
  /** Done pill text, e.g. "Paid". Default "Done". */
  doneLabel?: string;
  /** Extra row shown when done, e.g. { label: 'Paid', value: 'Today, 3:02 PM' }. */
  doneDetail?: { label: ReactNode; value: ReactNode };
  /** Link button shown when done, e.g. View receipt. */
  doneAction?: { label: string; icon?: ReactNode; onClick?: () => void };
  doneNote?: string;
  /** Shown under the card when onApprove rejects; default is the error's message. */
  errorText?: string;
  approvedNote?: string;
  rejectedNote?: string;
  sentNote?: string;
  discardedNote?: string;
  className?: string;
}

export interface Source { title: string; domain?: string; url?: string; }
export interface StreamingMessageProps {
  role?: 'assistant' | 'user';
  /** The text so far; pass the growing string while streaming. */
  text?: string;
  streaming?: boolean;
  agent?: Agent;
  /** Shown as numbered chips once streaming ends. */
  sources?: Source[];
  className?: string;
}

export interface RunStep { id?: string; label: ReactNode; detail?: ReactNode; status?: 'done' | 'failed' | 'running' | 'pending' | 'skipped'; /** ms from the run's start */ start?: number; /** ms */ duration?: number; }
export interface AgentRunTimelineProps { title?: ReactNode; steps: RunStep[]; /** Time scale in ms; default the end of the last step. */ total?: number; className?: string; }

export interface AgentHandoffProps {
  from: Agent;
  to: Agent;
  status?: 'pending' | 'transferring' | 'done';
  summary?: ReactNode;
  context?: { label: ReactNode; value: ReactNode }[];
  className?: string;
}

export interface ContextSegment { label: string; tokens: number; tone?: 'system' | 'tools' | 'files' | 'chat'; }
export interface ContextMeterProps {
  /** Token limit; default 200,000. */
  limit?: number;
  segments?: ContextSegment[];
  /** Override the total; default the sum of segments. */
  used?: number;
  /** Oldest first. */
  items?: { id?: string; label: ReactNode; tokens: number }[];
  /** Percent where the value turns warning; default 80. */
  warnAt?: number;
  /** Fraction of the limit where old content starts to drop; default 0.9. */
  forgetAt?: number;
  label?: string;
  className?: string;
}

export interface ModelOption {
  id: string;
  name: string;
  description?: string;
  /** 1 to 3 */
  speed?: number;
  /** $ per 1M input tokens */
  inputPrice?: number;
  /** $ per 1M output tokens */
  outputPrice?: number;
  /** Fixed cost per run; overrides the estimate. */
  cost?: number;
  /** e.g. "6s" */
  latency?: string;
  badge?: string;
}
export interface ModelPickerProps {
  models: ModelOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Tokens for one typical run; default 20,000 in and 2,000 out. */
  estimate?: { inputTokens: number; outputTokens: number };
  estimateLabel?: string;
  label?: string;
  name?: string;
  className?: string;
}

export interface InboxItem { id: string | number; agent?: Agent; kind?: string; title: ReactNode; description?: ReactNode; /** e.g. an amount */ meta?: ReactNode; time?: string; }
export interface AgentInboxProps {
  items: InboxItem[];
  onApprove?: (id: InboxItem['id'], item: InboxItem) => void;
  onReject?: (id: InboxItem['id'], item: InboxItem) => void;
  title?: string;
  emptyLabel?: string;
  className?: string;
}

export interface AgentBadgeProps { agent?: Agent; /** Avatar size; default sm. */ size?: 'xs' | 'sm' | 'md' | 'lg'; className?: string; }
export interface RollingNumberProps { value: string | number; className?: string; }

export declare const ThinkingState: (props: ThinkingStateProps) => JSX.Element;
export declare const ToolCall: (props: ToolCallProps) => JSX.Element;
export declare const ApprovalRequest: (props: ApprovalRequestProps) => JSX.Element;
export interface DraftMessageProps extends Omit<ApprovalRequestProps, 'message' | 'details' | 'description'> {
  to: ReactNode;
  subject: ReactNode;
  /** The agent's draft; editable before sending. */
  body: string;
  /** Character limit while editing; default 1000. */
  maxLength?: number;
}
/** An agent's drafted email or reply to read, edit and send: pending, editing, sent, discarded. */
export declare const DraftMessage: (props: DraftMessageProps) => JSX.Element;
export declare const StreamingMessage: (props: StreamingMessageProps) => JSX.Element;
export declare const AgentRunTimeline: (props: AgentRunTimelineProps) => JSX.Element;
export declare const AgentHandoff: (props: AgentHandoffProps) => JSX.Element;
export declare const ContextMeter: (props: ContextMeterProps) => JSX.Element;
export declare const ModelPicker: (props: ModelPickerProps) => JSX.Element;
export declare const AgentInbox: (props: AgentInboxProps) => JSX.Element;
/** An agent as a round Avatar. */
export declare const AgentBadge: (props: AgentBadgeProps) => JSX.Element;
/** Digits that roll to new values. */
export declare const RollingNumber: (props: RollingNumberProps) => JSX.Element;

export interface ThinkingMarkProps { /** px, default 20 */ size?: number; /** Any CSS colour; default color-text-highlight (violet). */ color?: string; /** Accessible label when it is the only sign of activity. */ label?: string; className?: string; }
export declare const ThinkingMark: (props: ThinkingMarkProps) => JSX.Element;

/** Phosphor Icons (bold weight), drawn in currentColor. Download, Refresh and Alert are older aliases. */
export declare const Icons: Record<'ArrowLeft' | 'X' | 'CheckCircle' | 'Clock' | 'WarningCircle' | 'Warning' | 'DownloadSimple' | 'ArrowsClockwise' | 'Copy' | 'MagnifyingGlass' | 'DotsThree' | 'CaretDown' | 'SlidersHorizontal' | 'Bell' | 'XCircle' | 'Check' | 'Info' | 'Sparkle' | 'CircleDashed' | 'HouseSimple' | 'Files' | 'CreditCard' | 'Target' | 'UsersThree' | 'CalendarPlus' | 'ArrowLineLeft' | 'FileText' | 'Equals' | 'ArrowLineDown' | 'ArrowLineUp' | 'ArrowUp' | 'ArrowDown' | 'MonitorPlay' | 'CaretLeft' | 'CaretRight' | 'User' | 'Minus' | 'WarningOctagon' | 'ArrowCounterClockwise' | 'Wrench' | 'Robot' | 'ArrowRight' | 'Lightning' | 'Tray' | 'Globe' | 'Brain' | 'ShieldCheck' | 'Timer' | 'Download' | 'Refresh' | 'Alert', (props?: { size?: number }) => JSX.Element>;
