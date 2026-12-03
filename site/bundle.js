/* @ds-bundle: {"format":4,"namespace":"SimpleDS","components":[{"name":"Button"},{"name":"IconButton"},{"name":"StatusPill"},{"name":"Input"},{"name":"Textarea"},{"name":"Dropdown"},{"name":"Chip"},{"name":"Tabs"},{"name":"Checkbox"},{"name":"Radio"},{"name":"Switch"},{"name":"Banner"},{"name":"Toast"},{"name":"Tooltip"},{"name":"Skeleton"},{"name":"Spinner"},{"name":"Modal"},{"name":"Card"},{"name":"Avatar"},{"name":"Table"},{"name":"Pagination"},{"name":"SidebarItem"},{"name":"Breadcrumb"},{"name":"ThinkingState"},{"name":"ToolCall"},{"name":"ApprovalRequest"},{"name":"DraftMessage"},{"name":"StreamingMessage"},{"name":"AgentRunTimeline"},{"name":"AgentHandoff"},{"name":"ContextMeter"},{"name":"ModelPicker"},{"name":"AgentInbox"},{"name":"ThinkingMark"}]} */
(function () {
  var h = window.React.createElement;

  /* Icons: Phosphor Icons 2.1.1, bold weight (MIT, phosphoricons.com). 256x256 grid, filled with currentColor. */
  var ICON_PATHS = {"ArrowLeft":["M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z"],"X":["M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"],"CheckCircle":["M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"],"Clock":["M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z"],"WarningCircle":["M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z"],"Warning":["M240.26,186.1,152.81,34.23h0a28.74,28.74,0,0,0-49.62,0L15.74,186.1a27.45,27.45,0,0,0,0,27.71A28.31,28.31,0,0,0,40.55,228h174.9a28.31,28.31,0,0,0,24.79-14.19A27.45,27.45,0,0,0,240.26,186.1Zm-20.8,15.7a4.46,4.46,0,0,1-4,2.2H40.55a4.46,4.46,0,0,1-4-2.2,3.56,3.56,0,0,1,0-3.73L124,46.2a4.77,4.77,0,0,1,8,0l87.44,151.87A3.56,3.56,0,0,1,219.46,201.8ZM116,136V104a12,12,0,0,1,24,0v32a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,176Z"],"DownloadSimple":["M228,144v64a12,12,0,0,1-12,12H40a12,12,0,0,1-12-12V144a12,12,0,0,1,24,0v52H204V144a12,12,0,0,1,24,0Zm-108.49,8.49a12,12,0,0,0,17,0l40-40a12,12,0,0,0-17-17L140,115V32a12,12,0,0,0-24,0v83L96.49,95.51a12,12,0,0,0-17,17Z"],"ArrowsClockwise":["M228,48V96a12,12,0,0,1-12,12H168a12,12,0,0,1,0-24h19l-7.8-7.8a75.55,75.55,0,0,0-53.32-22.26h-.43A75.49,75.49,0,0,0,72.39,75.57,12,12,0,1,1,55.61,58.41a99.38,99.38,0,0,1,69.87-28.47H126A99.42,99.42,0,0,1,196.2,59.23L204,67V48a12,12,0,0,1,24,0ZM183.61,180.43a75.49,75.49,0,0,1-53.09,21.63h-.43A75.55,75.55,0,0,1,76.77,179.8L69,172H88a12,12,0,0,0,0-24H40a12,12,0,0,0-12,12v48a12,12,0,0,0,24,0V189l7.8,7.8A99.42,99.42,0,0,0,130,226.06h.56a99.38,99.38,0,0,0,69.87-28.47,12,12,0,0,0-16.78-17.16Z"],"Copy":["M216,28H88A12,12,0,0,0,76,40V76H40A12,12,0,0,0,28,88V216a12,12,0,0,0,12,12H168a12,12,0,0,0,12-12V180h36a12,12,0,0,0,12-12V40A12,12,0,0,0,216,28ZM156,204H52V100H156Zm48-48H180V88a12,12,0,0,0-12-12H100V52H204Z"],"MagnifyingGlass":["M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z"],"DotsThree":["M144,128a16,16,0,1,1-16-16A16,16,0,0,1,144,128ZM60,112a16,16,0,1,0,16,16A16,16,0,0,0,60,112Zm136,0a16,16,0,1,0,16,16A16,16,0,0,0,196,112Z"],"CaretDown":["M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z"],"SlidersHorizontal":["M40,92H70.06a36,36,0,0,0,67.88,0H216a12,12,0,0,0,0-24H137.94a36,36,0,0,0-67.88,0H40a12,12,0,0,0,0,24Zm64-24A12,12,0,1,1,92,80,12,12,0,0,1,104,68Zm112,96H201.94a36,36,0,0,0-67.88,0H40a12,12,0,0,0,0,24h94.06a36,36,0,0,0,67.88,0H216a12,12,0,0,0,0-24Zm-48,24a12,12,0,1,1,12-12A12,12,0,0,1,168,188Z"],"Bell":["M225.29,165.93C216.61,151,212,129.57,212,104a84,84,0,0,0-168,0c0,25.58-4.59,47-13.27,61.93A20.08,20.08,0,0,0,30.66,186,19.77,19.77,0,0,0,48,196H84.18a44,44,0,0,0,87.64,0H208a19.77,19.77,0,0,0,17.31-10A20.08,20.08,0,0,0,225.29,165.93ZM128,212a20,20,0,0,1-19.6-16h39.2A20,20,0,0,1,128,212ZM54.66,172C63.51,154,68,131.14,68,104a60,60,0,0,1,120,0c0,27.13,4.48,50,13.33,68Z"],"XCircle":["M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"],"Check":["M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"],"Info":["M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z"],"Sparkle":["M199,125.31l-49.88-18.39L130.69,57a19.92,19.92,0,0,0-37.38,0L74.92,106.92,25,125.31a19.92,19.92,0,0,0,0,37.38l49.88,18.39L93.31,231a19.92,19.92,0,0,0,37.38,0l18.39-49.88L199,162.69a19.92,19.92,0,0,0,0-37.38Zm-63.38,35.16a12,12,0,0,0-7.11,7.11L112,212.28l-16.47-44.7a12,12,0,0,0-7.11-7.11L43.72,144l44.7-16.47a12,12,0,0,0,7.11-7.11L112,75.72l16.47,44.7a12,12,0,0,0,7.11,7.11L180.28,144ZM140,40a12,12,0,0,1,12-12h12V16a12,12,0,0,1,24,0V28h12a12,12,0,0,1,0,24H188V64a12,12,0,0,1-24,0V52H152A12,12,0,0,1,140,40ZM252,88a12,12,0,0,1-12,12h-4v4a12,12,0,0,1-24,0v-4h-4a12,12,0,0,1,0-24h4V72a12,12,0,0,1,24,0v4h4A12,12,0,0,1,252,88Z"],"CircleDashed":["M92.38,38.05A12,12,0,0,1,101,23.42a108,108,0,0,1,54,0,12,12,0,1,1-6,23.23,84.11,84.11,0,0,0-42,0A12,12,0,0,1,92.38,38.05ZM50.94,52.34a108.1,108.1,0,0,0-27,46.76,12,12,0,0,0,8.37,14.77,12.2,12.2,0,0,0,3.2.43,12,12,0,0,0,11.56-8.8,84,84,0,0,1,21-36.35A12,12,0,1,0,50.94,52.34Zm-3.88,98.14a12,12,0,0,0-23.12,6.42,108,108,0,0,0,27,46.78A12,12,0,0,0,68,186.85,84,84,0,0,1,47.06,150.48ZM149,209.35a84,84,0,0,1-42,0,12,12,0,1,0-6,23.23,108,108,0,0,0,54,0,12,12,0,1,0-6-23.23Zm74.72-67.22A12,12,0,0,0,209,150.5a84,84,0,0,1-21,36.35,12,12,0,0,0,17.12,16.82,108.19,108.19,0,0,0,27-46.77A12,12,0,0,0,223.71,142.13Zm-14.77-36.61a12,12,0,0,0,23.12-6.42,108,108,0,0,0-27-46.78A12,12,0,1,0,188,69.15,84,84,0,0,1,208.94,105.52Z"],"HouseSimple":["M222.14,105.85l-80-80a20,20,0,0,0-28.28,0l-80,80A19.86,19.86,0,0,0,28,120v96a12,12,0,0,0,12,12H216a12,12,0,0,0,12-12V120A19.86,19.86,0,0,0,222.14,105.85ZM204,204H52V121.65l76-76,76,76Z"],"Files":["M220.49,59.51l-40-40A12,12,0,0,0,172,16H92A20,20,0,0,0,72,36V56H56A20,20,0,0,0,36,76V216a20,20,0,0,0,20,20H164a20,20,0,0,0,20-20V196h20a20,20,0,0,0,20-20V68A12,12,0,0,0,220.49,59.51ZM160,212H60V80h67l33,33Zm40-40H184V108a12,12,0,0,0-3.51-8.49l-40-40A12,12,0,0,0,132,56H96V40h71l33,33Zm-56-28a12,12,0,0,1-12,12H88a12,12,0,0,1,0-24h44A12,12,0,0,1,144,144Zm0,40a12,12,0,0,1-12,12H88a12,12,0,0,1,0-24h44A12,12,0,0,1,144,184Z"],"CreditCard":["M224,44H32A20,20,0,0,0,12,64V192a20,20,0,0,0,20,20H224a20,20,0,0,0,20-20V64A20,20,0,0,0,224,44Zm-4,24V88H36V68ZM36,188V112H220v76Zm172-24a12,12,0,0,1-12,12H164a12,12,0,0,1,0-24h32A12,12,0,0,1,208,164Zm-68,0a12,12,0,0,1-12,12H116a12,12,0,0,1,0-24h12A12,12,0,0,1,140,164Z"],"Target":["M229.26,90.4a108,108,0,0,1-177.63,114A108,108,0,0,1,195.41,43.63l20.1-20.11a12,12,0,0,1,17,17l-96,96a12,12,0,1,1-17-17l24-24a36,36,0,1,0,19.76,39.65,12,12,0,0,1,23.53,4.74,60,60,0,1,1-25.73-62L178.3,60.74a84,84,0,1,0,28.46,38,12,12,0,1,1,22.5-8.35Z"],"UsersThree":["M164.38,181.1a52,52,0,1,0-72.76,0,75.89,75.89,0,0,0-30,28.89,12,12,0,0,0,20.78,12,53,53,0,0,1,91.22,0,12,12,0,1,0,20.78-12A75.89,75.89,0,0,0,164.38,181.1ZM100,144a28,28,0,1,1,28,28A28,28,0,0,1,100,144Zm147.21,9.59a12,12,0,0,1-16.81-2.39c-8.33-11.09-19.85-19.59-29.33-21.64a12,12,0,0,1-1.82-22.91,20,20,0,1,0-24.78-28.3,12,12,0,1,1-21-11.6,44,44,0,1,1,73.28,48.35,92.18,92.18,0,0,1,22.85,21.69A12,12,0,0,1,247.21,153.59Zm-192.28-24c-9.48,2.05-21,10.55-29.33,21.65A12,12,0,0,1,6.41,136.79,92.37,92.37,0,0,1,29.26,115.1a44,44,0,1,1,73.28-48.35,12,12,0,1,1-21,11.6,20,20,0,1,0-24.78,28.3,12,12,0,0,1-1.82,22.91Z"],"CalendarPlus":["M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Zm112-52a12,12,0,0,1-12,12H140v12a12,12,0,0,1-24,0V164H104a12,12,0,0,1,0-24h12V128a12,12,0,0,1,24,0v12h12A12,12,0,0,1,164,152Z"],"ArrowLineLeft":["M236,128a12,12,0,0,1-12,12H109l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L109,116H224A12,12,0,0,1,236,128ZM40,28A12,12,0,0,0,28,40V216a12,12,0,0,0,24,0V40A12,12,0,0,0,40,28Z"],"FileText":["M216.49,79.52l-56-56A12,12,0,0,0,152,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V88A12,12,0,0,0,216.49,79.52ZM160,57l23,23H160ZM60,212V44h76V92a12,12,0,0,0,12,12h48V212Zm112-80a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,132Zm0,40a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,172Z"],"Equals":["M228,160a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,160ZM40,108H216a12,12,0,0,0,0-24H40a12,12,0,0,0,0,24Z"],"ArrowLineDown":["M47.51,112.49a12,12,0,0,1,17-17L116,147V32a12,12,0,0,1,24,0V147l51.51-51.52a12,12,0,0,1,17,17l-72,72a12,12,0,0,1-17,0ZM216,204H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Z"],"ArrowLineUp":["M208.49,143.51a12,12,0,0,1-17,17L140,109V224a12,12,0,0,1-24,0V109L64.49,160.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0ZM216,28H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Z"],"ArrowUp":["M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z"],"ArrowDown":["M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z"],"MonitorPlay":["M168,120a12,12,0,0,1-5.12,9.83l-40,28A12,12,0,0,1,104,148V92a12,12,0,0,1,18.88-9.83l40,28A12,12,0,0,1,168,120Zm68-56V176a28,28,0,0,1-28,28H48a28,28,0,0,1-28-28V64A28,28,0,0,1,48,36H208A28,28,0,0,1,236,64Zm-24,0a4,4,0,0,0-4-4H48a4,4,0,0,0-4,4V176a4,4,0,0,0,4,4H208a4,4,0,0,0,4-4ZM160,216H96a12,12,0,0,0,0,24h64a12,12,0,0,0,0-24Z"],"CaretLeft":["M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z"],"CaretRight":["M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"],"User":["M234.38,210a123.36,123.36,0,0,0-60.78-53.23,76,76,0,1,0-91.2,0A123.36,123.36,0,0,0,21.62,210a12,12,0,1,0,20.77,12c18.12-31.32,50.12-50,85.61-50s67.49,18.69,85.61,50a12,12,0,0,0,20.77-12ZM76,96a52,52,0,1,1,52,52A52.06,52.06,0,0,1,76,96Z"],"Minus":["M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z"],"WarningOctagon":["M116,132V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0ZM236,91.55v72.9a19.86,19.86,0,0,1-5.86,14.14l-51.55,51.55A19.85,19.85,0,0,1,164.45,236H91.55a19.85,19.85,0,0,1-14.14-5.86L25.86,178.59A19.86,19.86,0,0,1,20,164.45V91.55a19.86,19.86,0,0,1,5.86-14.14L77.41,25.86A19.85,19.85,0,0,1,91.55,20h72.9a19.85,19.85,0,0,1,14.14,5.86l51.55,51.55A19.86,19.86,0,0,1,236,91.55Zm-24,1.66L162.79,44H93.21L44,93.21v69.58L93.21,212h69.58L212,162.79ZM128,156a16,16,0,1,0,16,16A16,16,0,0,0,128,156Z"],"ArrowCounterClockwise":["M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z"],"Wrench":["M230.47,67.5a12,12,0,0,0-19.26-4.32L172.43,99l-12.68-2.72L157,83.57l35.79-38.78a12,12,0,0,0-4.32-19.26A76.07,76.07,0,0,0,88.41,121.64L30.92,174.18a4.68,4.68,0,0,0-.39.38,36,36,0,0,0,50.91,50.91l.38-.39,52.54-57.49A76.05,76.05,0,0,0,230.47,67.5ZM160,148a51.5,51.5,0,0,1-23.35-5.52,12,12,0,0,0-14.26,2.62L64.31,208.66a12,12,0,0,1-17-17l63.55-58.07a12,12,0,0,0,2.62-14.26A51.5,51.5,0,0,1,108,96a52.06,52.06,0,0,1,52-52h.89L135.17,71.87a12,12,0,0,0-2.91,10.65l5.66,26.35a12,12,0,0,0,9.21,9.21l26.35,5.66a12,12,0,0,0,10.65-2.91L212,95.12c0,.3,0,.59,0,.89A52.06,52.06,0,0,1,160,148Z"],"Robot":["M72,104a16,16,0,1,1,16,16A16,16,0,0,1,72,104Zm96,16a16,16,0,1,0-16-16A16,16,0,0,0,168,120Zm68-40V192a36,36,0,0,1-36,36H56a36,36,0,0,1-36-36V80A36,36,0,0,1,56,44h60V16a12,12,0,0,1,24,0V44h60A36,36,0,0,1,236,80Zm-24,0a12,12,0,0,0-12-12H56A12,12,0,0,0,44,80V192a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12Zm-12,82a30,30,0,0,1-30,30H86a30,30,0,0,1,0-60h84A30,30,0,0,1,200,162Zm-80-6v12h16V156ZM86,168H96V156H86a6,6,0,0,0,0,12Zm90-6a6,6,0,0,0-6-6H160v12h10A6,6,0,0,0,176,162Z"],"ArrowRight":["M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"],"Lightning":["M219.71,117.38a12,12,0,0,0-7.25-8.52L161.28,88.39l10.59-70.61a12,12,0,0,0-20.64-10l-112,120a12,12,0,0,0,4.31,19.33l51.18,20.47L84.13,238.22a12,12,0,0,0,20.64,10l112-120A12,12,0,0,0,219.71,117.38ZM113.6,203.55l6.27-41.77a12,12,0,0,0-7.41-12.92L68.74,131.37,142.4,52.45l-6.27,41.77a12,12,0,0,0,7.41,12.92l43.72,17.49Z"],"Tray":["M208,28H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28Zm-4,24v92H179.31a19.86,19.86,0,0,0-14.14,5.86L147,168H109L90.83,149.86A19.86,19.86,0,0,0,76.69,144H52V52ZM52,204V168H75l18.14,18.14A19.86,19.86,0,0,0,107.31,192h41.38a19.86,19.86,0,0,0,14.14-5.86L181,168h23v36Z"],"Globe":["M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,187a113.4,113.4,0,0,1-20.39-35h40.82a116.94,116.94,0,0,1-10,20.77A108.61,108.61,0,0,1,128,207Zm-26.49-59a135.42,135.42,0,0,1,0-40h53a135.42,135.42,0,0,1,0,40ZM44,128a83.49,83.49,0,0,1,2.43-20H77.25a160.63,160.63,0,0,0,0,40H46.43A83.49,83.49,0,0,1,44,128Zm84-79a113.4,113.4,0,0,1,20.39,35H107.59a116.94,116.94,0,0,1,10-20.77A108.61,108.61,0,0,1,128,49Zm50.73,59h30.82a83.52,83.52,0,0,1,0,40H178.75a160.63,160.63,0,0,0,0-40Zm20.77-24H173.71a140.82,140.82,0,0,0-15.5-34.36A84.51,84.51,0,0,1,199.52,84ZM97.79,49.64A140.82,140.82,0,0,0,82.29,84H56.48A84.51,84.51,0,0,1,97.79,49.64ZM56.48,172H82.29a140.82,140.82,0,0,0,15.5,34.36A84.51,84.51,0,0,1,56.48,172Zm101.73,34.36A140.82,140.82,0,0,0,173.71,172h25.81A84.51,84.51,0,0,1,158.21,206.36Z"],"Brain":["M252,124a60.14,60.14,0,0,0-32-53.08,52,52,0,0,0-92-32.11A52,52,0,0,0,36,70.92a60,60,0,0,0,0,106.14,52,52,0,0,0,92,32.13,52,52,0,0,0,92-32.13A60.05,60.05,0,0,0,252,124ZM88,204a28,28,0,0,1-26.85-20.07c1,0,1.89.07,2.85.07h8a12,12,0,0,0,0-24H64A36,36,0,0,1,52,90.05a12,12,0,0,0,8-11.32V72a28,28,0,0,1,56,0v60.18a51.61,51.61,0,0,0-7.2-3.85,12,12,0,1,0-9.6,22A28,28,0,0,1,88,204Zm104-44h-8a12,12,0,0,0,0,24h8c1,0,1.9,0,2.85-.07a28,28,0,1,1-38-33.61,12,12,0,1,0-9.6-22,51.61,51.61,0,0,0-7.2,3.85V72a28,28,0,0,1,56,0v6.73a12,12,0,0,0,8,11.32,36,36,0,0,1-12,70Zm16-44a12,12,0,0,1-12,12,40,40,0,0,1-40-40V84a12,12,0,0,1,24,0v4a16,16,0,0,0,16,16A12,12,0,0,1,208,116ZM100,88a40,40,0,0,1-40,40,12,12,0,0,1,0-24A16,16,0,0,0,76,88V84a12,12,0,0,1,24,0Z"],"ShieldCheck":["M208,36H48A20,20,0,0,0,28,56v56c0,54.29,26.32,87.22,48.4,105.29,23.71,19.39,47.44,26,48.44,26.29a12.1,12.1,0,0,0,6.32,0c1-.28,24.73-6.9,48.44-26.29,22.08-18.07,48.4-51,48.4-105.29V56A20,20,0,0,0,208,36Zm-4,76c0,35.71-13.09,64.69-38.91,86.15A126.28,126.28,0,0,1,128,219.38a126.14,126.14,0,0,1-37.09-21.23C65.09,176.69,52,147.71,52,112V60H204ZM79.51,144.49a12,12,0,1,1,17-17L112,143l47.51-47.52a12,12,0,0,1,17,17l-56,56a12,12,0,0,1-17,0Z"],"Timer":["M128,44a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,44Zm0,168a72,72,0,1,1,72-72A72.08,72.08,0,0,1,128,212ZM164.49,99.51a12,12,0,0,1,0,17l-28,28a12,12,0,0,1-17-17l28-28A12,12,0,0,1,164.49,99.51ZM92,16A12,12,0,0,1,104,4h48a12,12,0,0,1,0,24H104A12,12,0,0,1,92,16Z"]};
  function phosphor(name) {
    return function (p) {
      var size = (p && p.size) || 20;
      return h('svg', { width: size, height: size, viewBox: '0 0 256 256', fill: 'currentColor', 'aria-hidden': true, focusable: 'false' },
        ICON_PATHS[name].map(function (d, i) { return h('path', { key: i, d: d }); }));
    };
  }
  var Icons = {};
  Object.keys(ICON_PATHS).forEach(function (n) { Icons[n] = phosphor(n); });
  /* older names kept so existing code keeps working */
  Icons.Download = Icons.DownloadSimple; Icons.Refresh = Icons.ArrowsClockwise; Icons.Alert = Icons.WarningCircle;

  function cx() {
    return Array.prototype.filter.call(arguments, Boolean).join(' ');
  }

  /* props a component consumes itself; everything else (aria-*, data-*, style, title, pointer and key handlers) passes to the element */
  function passThrough(props, own) {
    var out = {};
    for (var k in props) if (Object.prototype.hasOwnProperty.call(props, k) && own.indexOf(k) === -1) out[k] = props[k];
    return out;
  }
  var BTN_OWN = ['variant', 'size', 'block', 'icon', 'children', 'className', 'type', 'label'];
  function Button(props) {
    var variant = props.variant || 'primary';
    var size = props.size || 'md';
    return h('button', Object.assign(passThrough(props, BTN_OWN), {
      type: props.type || 'button',
      className: cx('pg-btn', 'pg-btn--' + variant, 'pg-btn--' + size, props.block && 'pg-btn--block', props.className)
    }), props.icon ? h('span', { className: 'pg-btn__icon' }, props.icon) : null, h('span', { className: 'pg-btn__label' }, props.children));
  }

  function IconButton(props) {
    var variant = props.variant || 'secondary';
    var size = props.size || 'md';
    return h('button', Object.assign(passThrough(props, BTN_OWN), {
      type: 'button',
      className: cx('pg-btn', 'pg-btn--' + variant, 'pg-btn--' + size, 'pg-icon-btn', props.className),
      'aria-label': props.label,
      title: props.label
    }), props.icon || h(Icons.ArrowLeft));
  }

  function StatusPill(props) {
    var status = props.status || 'completed';
    var labels = { completed: 'Completed', pending: 'Pending', alert: 'Failed', neutral: 'Draft', info: 'Info', highlight: 'New' };
    var label = props.children || labels[status];
    var iconFor = { completed: Icons.CheckCircle, pending: Icons.WarningCircle, alert: Icons.XCircle, neutral: Icons.CircleDashed, info: Icons.Info, highlight: Icons.Sparkle };
    var icon = props.icon === false ? null : props.icon || h(iconFor[status] || Icons.CheckCircle, { size: 16 });
    return h('span', { className: cx('pg-pill', 'pg-pill--' + status, props.appearance === 'plain' && 'pg-pill--plain', props.className) }, icon, h('span', null, label));
  }

  /* ---------- form helpers ---------- */
  var idSeq = 0;
  function useFieldId(given) {
    var ref = window.React.useRef(null);
    if (!ref.current) { idSeq += 1; ref.current = given || 'pg-f' + idSeq; }
    return ref.current;
  }

  function FieldShell(props, control) {
    var hasError = !!props.error;
    var msg = typeof props.error === 'string' ? props.error : props.hint;
    return h('div', { className: cx('pg-field', props.block !== false && 'pg-field--block') },
      props.label ? h('label', { className: 'pg-field__label', htmlFor: props.id, id: props.id + '-label' }, props.label,
        props.required ? h('span', { className: 'pg-field__req', 'aria-hidden': true }, ' *') : null) : null,
      control,
      msg ? h('p', { className: cx('pg-field__msg', hasError && 'pg-field__msg--error'), id: props.id + '-msg' },
        hasError ? h(Icons.WarningCircle, { size: 16 }) : null, h('span', null, msg)) : null
    );
  }

  /* ---------- Input ---------- */
  function Input(props) {
    var id = useFieldId(props.id);
    var size = props.size || 'md';
    var describedBy = (props.error || props.hint) ? id + '-msg' : undefined;
    var control = h('div', {
      className: cx('pg-control', 'pg-control--' + size, props.error && 'is-error', props.disabled && 'is-disabled', props.className)
    },
      props.icon ? h('span', { className: 'pg-control__icon' }, props.icon) : null,
      h('input', {
        id: id, className: 'pg-control__input', type: props.type || 'text',
        placeholder: props.placeholder, value: props.value, defaultValue: props.defaultValue,
        onChange: props.onChange, disabled: props.disabled, required: props.required, name: props.name,
        'aria-invalid': props.error ? true : undefined, 'aria-describedby': describedBy
      }),
      props.suffix ? h('span', { className: 'pg-control__suffix' }, props.suffix) : null
    );
    return FieldShell({ id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, block: props.block }, control);
  }

  /* ---------- Textarea ---------- */
  function Textarea(props) {
    var id = useFieldId(props.id);
    var initial = props.value != null ? props.value : (props.defaultValue || '');
    var countState = window.React.useState(String(initial).length);
    var count = props.value != null ? String(props.value).length : countState[0];
    var describedBy = (props.error || props.hint) ? id + '-msg' : undefined;
    function onChange(e) { countState[1](e.target.value.length); if (props.onChange) props.onChange(e); }
    var control = h('div', {
      className: cx('pg-control', 'pg-control--area', props.error && 'is-error', props.disabled && 'is-disabled', props.className)
    },
      h('textarea', {
        id: id, className: 'pg-control__input pg-control__textarea', rows: props.rows || 4,
        placeholder: props.placeholder, value: props.value, defaultValue: props.defaultValue,
        onChange: onChange, disabled: props.disabled, required: props.required, name: props.name, maxLength: props.maxLength,
        'aria-invalid': props.error ? true : undefined, 'aria-describedby': describedBy
      }),
      props.maxLength ? h('span', { className: 'pg-control__count', 'aria-live': 'polite' }, count + ' / ' + props.maxLength) : null
    );
    return FieldShell({ id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, block: props.block }, control);
  }

  /* ---------- Dropdown ---------- */
  function Dropdown(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var options = props.options || [];
    var multiple = !!props.multiple;
    var variant = props.variant || 'field';
    var size = props.size || 'md';
    var empty = multiple ? [] : null;
    var internal = R.useState(props.defaultValue != null ? props.defaultValue : empty);
    var value = props.value !== undefined ? props.value : internal[0];
    var openState = R.useState(!!props.defaultOpen);
    var open = openState[0];
    var activeState = R.useState(0);
    var active = activeState[0];
    var rootRef = R.useRef(null);

    function setOpen(next) { if (!props.disabled) openState[1](next); }
    function isSelected(v) { return multiple ? (value || []).indexOf(v) !== -1 : value === v; }
    function commit(next) { if (props.value === undefined) internal[1](next); if (props.onChange) props.onChange(next); }
    function choose(opt) {
      if (opt.disabled) return;
      if (multiple) {
        var list = (value || []).slice();
        var at = list.indexOf(opt.value);
        if (at === -1) list.push(opt.value); else list.splice(at, 1);
        commit(list);
      } else { commit(opt.value); setOpen(false); }
    }

    R.useEffect(function () {
      if (!open) return undefined;
      function onDown(e) { if (rootRef.current && !rootRef.current.contains(e.target)) openState[1](false); }
      document.addEventListener('mousedown', onDown);
      return function () { document.removeEventListener('mousedown', onDown); };
    }, [open]);

    function onKeyDown(e) {
      if (props.disabled) return;
      var k = e.key;
      if (!open && (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ')) {
        e.preventDefault(); setOpen(true);
        var first = options.findIndex(function (o) { return isSelected(o.value); });
        activeState[1](first === -1 ? 0 : first); return;
      }
      if (!open) return;
      if (k === 'Escape' || k === 'Tab') { setOpen(false); return; }
      if (k === 'ArrowDown') { e.preventDefault(); activeState[1](Math.min(options.length - 1, active + 1)); }
      else if (k === 'ArrowUp') { e.preventDefault(); activeState[1](Math.max(0, active - 1)); }
      else if (k === 'Home') { e.preventDefault(); activeState[1](0); }
      else if (k === 'End') { e.preventDefault(); activeState[1](options.length - 1); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (options[active]) choose(options[active]); }
    }

    var picked = options.filter(function (o) { return isSelected(o.value); });
    var text = picked.length === 0 ? (props.placeholder || 'Select') :
      picked.length === 1 ? picked[0].label : picked.length + ' selected';
    var listId = id + '-list';
    var describedBy = (props.error || props.hint) ? id + '-msg' : undefined;

    var trigger = h('button', {
      type: 'button', id: id,
      className: variant === 'filter'
        ? cx('pg-select__filter', open && 'is-open', props.className)
        : cx('pg-control', 'pg-control--' + size, 'pg-select__trigger', open && 'is-open', props.error && 'is-error', props.disabled && 'is-disabled', props.className),
      disabled: props.disabled,
      'aria-haspopup': 'listbox', 'aria-expanded': open, 'aria-controls': listId,
      'aria-labelledby': props.label ? id + '-label ' + id : undefined,
      'aria-activedescendant': open && options[active] ? listId + '-' + active : undefined,
      'aria-invalid': props.error ? true : undefined, 'aria-describedby': describedBy,
      onClick: function () { setOpen(!open); }, onKeyDown: onKeyDown
    },
      props.icon ? h('span', { className: 'pg-control__icon' }, props.icon) : null,
      h('span', { className: cx('pg-select__value', picked.length === 0 && 'is-placeholder') }, text),
      h('span', { className: 'pg-select__caret' }, h(Icons.CaretDown, { size: 20 }))
    );

    var menu = open ? h('ul', {
      id: listId, role: 'listbox', className: 'pg-menu', 'aria-multiselectable': multiple || undefined
    }, options.map(function (opt, i) {
      var sel = isSelected(opt.value);
      return h('li', {
        key: String(opt.value), id: listId + '-' + i, role: 'option', 'aria-selected': sel, 'aria-disabled': opt.disabled || undefined,
        className: cx('pg-menu__item', i === active && 'is-active', sel && 'is-selected', opt.disabled && 'is-disabled'),
        onMouseEnter: function () { activeState[1](i); },
        onMouseDown: function (e) { e.preventDefault(); },
        onClick: function () { choose(opt); }
      },
        multiple ? h('span', { className: cx('pg-check', sel && 'is-checked'), 'aria-hidden': true }, sel ? h(Icons.Check, { size: 16 }) : null) : null,
        opt.icon ? h('span', { className: 'pg-menu__icon' }, opt.icon) : null,
        h('span', { className: 'pg-menu__label' }, opt.label),
        !multiple && sel ? h('span', { className: 'pg-menu__tick' }, h(Icons.Check, { size: 20 })) : null
      );
    })) : null;

    var control = h('div', { className: cx('pg-select', variant === 'filter' && 'pg-select--filter'), ref: rootRef }, trigger, menu);
    if (variant === 'filter') return control;
    return FieldShell({ id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, block: props.block }, control);
  }

  /* ---------- Chip ---------- */
  function Chip(props) {
    var size = props.size || 'md';
    var cls = cx('pg-chip', 'pg-chip--' + size, props.selected && 'is-selected', props.disabled && 'is-disabled', props.className);
    var lead = props.selected ? h('span', { className: 'pg-chip__check' }, h(Icons.Check, { size: 16 }))
      : props.icon ? h('span', { className: 'pg-chip__icon' }, props.icon) : null;
    if (props.onRemove) {
      return h('span', { className: cls },
        lead, h('span', { className: 'pg-chip__label' }, props.children),
        h('button', {
          type: 'button', className: 'pg-chip__remove', disabled: props.disabled,
          'aria-label': 'Remove ' + (typeof props.children === 'string' ? props.children : ''), onClick: props.onRemove
        }, h(Icons.X, { size: 14 }))
      );
    }
    if (props.href) {
      return h('a', { className: cls, href: props.href, target: props.target, rel: props.target === '_blank' ? 'noreferrer' : undefined, title: props.title, style: props.style },
        lead, h('span', { className: 'pg-chip__label' }, props.children));
    }
    return h('button', {
      type: 'button', className: cls, disabled: props.disabled, title: props.title, style: props.style,
      'aria-pressed': props.onClick ? !!props.selected : undefined, onClick: props.onClick
    }, lead, h('span', { className: 'pg-chip__label' }, props.children));
  }

  /* ---------- Tabs (segmented or line), with a sliding indicator ---------- */
  function Tabs(props) {
    var R = window.React;
    var items = props.items || [];
    var variant = props.variant || 'segmented';
    var size = props.size || 'md';
    var first = items.length ? items[0].value : null;
    var internal = R.useState(props.defaultValue !== undefined ? props.defaultValue : first);
    var value = props.value !== undefined ? props.value : internal[0];
    var refs = R.useRef([]);
    var listRef = R.useRef(null);
    var ind = R.useState(null);
    var ready = R.useState(false);
    var activeIndex = items.findIndex(function (it) { return it.value === value; });

    function measure() {
      var el = refs.current[activeIndex];
      if (!el) { ind[1](null); return; }
      ind[1]({ x: el.offsetLeft, w: el.offsetWidth });
    }
    R.useLayoutEffect(measure, [activeIndex, variant, size, items.length]);
    R.useEffect(function () {
      var raf = window.requestAnimationFrame(function () { ready[1](true); });
      var ro = window.ResizeObserver ? new window.ResizeObserver(function () { measure(); }) : null;
      if (ro && listRef.current) ro.observe(listRef.current);
      return function () { window.cancelAnimationFrame(raf); if (ro) ro.disconnect(); };
    }, [activeIndex]);

    function select(v) { if (props.value === undefined) internal[1](v); if (props.onChange) props.onChange(v); }
    function onKeyDown(e, i) {
      var enabled = items.map(function (it, n) { return it.disabled ? -1 : n; }).filter(function (n) { return n !== -1; });
      var pos = enabled.indexOf(i), next = null;
      if (e.key === 'ArrowRight') next = enabled[(pos + 1) % enabled.length];
      else if (e.key === 'ArrowLeft') next = enabled[(pos - 1 + enabled.length) % enabled.length];
      else if (e.key === 'Home') next = enabled[0];
      else if (e.key === 'End') next = enabled[enabled.length - 1];
      if (next == null) return;
      e.preventDefault(); select(items[next].value);
      if (refs.current[next]) refs.current[next].focus();
    }
    var indicator = ind[0] ? h('span', {
      className: cx('pg-tabs__indicator', ready[0] && 'is-ready'), 'aria-hidden': true,
      style: { width: ind[0].w + 'px', transform: 'translateX(' + ind[0].x + 'px)' }
    }) : null;
    return h('div', {
      role: 'tablist', 'aria-label': props.label, ref: listRef,
      className: cx('pg-tabs', 'pg-tabs--' + variant, 'pg-tabs--' + size, props.block && 'pg-tabs--block', props.className)
    }, indicator, items.map(function (it, i) {
      var on = it.value === value;
      return h('button', {
        key: String(it.value), type: 'button', role: 'tab', 'aria-selected': on, tabIndex: on ? 0 : -1,
        disabled: it.disabled, ref: function (el) { refs.current[i] = el; },
        className: cx('pg-tabs__tab', on && 'is-active'),
        onClick: function () { select(it.value); }, onKeyDown: function (e) { onKeyDown(e, i); }
      },
        it.icon ? h('span', { className: 'pg-tabs__icon' }, it.icon) : null,
        h('span', null, it.label),
        it.count != null ? h('span', { className: 'pg-tabs__count' }, it.count) : null
      );
    }));
  }

  /* ---------- shared: controlled-or-uncontrolled value ---------- */
  function useControlled(value, defaultValue) {
    var s = window.React.useState(defaultValue);
    var controlled = value !== undefined;
    return [controlled ? value : s[0], function (v) { if (!controlled) s[1](v); }];
  }

  /* ---------- Checkbox ---------- */
  function Checkbox(props) {
    var id = useFieldId(props.id);
    var st = useControlled(props.checked, !!props.defaultChecked);
    var checked = st[0];
    var ref = window.React.useRef(null);
    window.React.useEffect(function () { if (ref.current) ref.current.indeterminate = !!props.indeterminate; }, [props.indeterminate]);
    var mark = props.indeterminate ? h(Icons.Minus, { size: 14 }) : checked ? h(Icons.Check, { size: 14 }) : null;
    return h('label', { className: cx('pg-choice', props.disabled && 'is-disabled', props.className), htmlFor: id },
      h('span', { className: 'pg-choice__control' },
        h('input', {
          ref: ref, id: id, type: 'checkbox', className: 'pg-choice__input', name: props.name, value: props.value,
          checked: checked, disabled: props.disabled, 'aria-describedby': props.description ? id + '-desc' : undefined,
          onChange: function (e) { st[1](e.target.checked); if (props.onChange) props.onChange(e.target.checked, e); }
        }),
        h('span', { className: cx('pg-check', (checked || props.indeterminate) && 'is-checked'), 'aria-hidden': true }, mark)
      ),
      (props.label || props.description) ? h('span', { className: 'pg-choice__text' },
        props.label ? h('span', { className: 'pg-choice__label' }, props.label) : null,
        props.description ? h('span', { className: 'pg-choice__desc', id: id + '-desc' }, props.description) : null
      ) : null
    );
  }

  /* ---------- Radio and RadioGroup ---------- */
  function Radio(props) {
    var id = useFieldId(props.id);
    return h('label', { className: cx('pg-choice', props.disabled && 'is-disabled', props.className), htmlFor: id },
      h('span', { className: 'pg-choice__control' },
        h('input', {
          id: id, type: 'radio', className: 'pg-choice__input', name: props.name, value: props.value,
          checked: props.checked, defaultChecked: props.defaultChecked, disabled: props.disabled,
          'aria-describedby': props.description ? id + '-desc' : undefined,
          onChange: function (e) { if (props.onChange) props.onChange(props.value, e); }
        }),
        h('span', { className: cx('pg-radio', props.checked && 'is-checked'), 'aria-hidden': true })
      ),
      (props.label || props.description) ? h('span', { className: 'pg-choice__text' },
        props.label ? h('span', { className: 'pg-choice__label' }, props.label) : null,
        props.description ? h('span', { className: 'pg-choice__desc', id: id + '-desc' }, props.description) : null
      ) : null
    );
  }

  function RadioGroup(props) {
    var name = useFieldId(props.name);
    var st = useControlled(props.value, props.defaultValue);
    return h('div', {
      role: 'radiogroup', 'aria-label': props.label,
      className: cx('pg-choice-group', props.direction === 'row' && 'pg-choice-group--row', props.className)
    },
      props.label ? h('span', { className: 'pg-field__label' }, props.label) : null,
      h('div', { className: 'pg-choice-group__items' }, (props.options || []).map(function (o) {
        return h(Radio, {
          key: o.value, name: name, value: o.value, label: o.label, description: o.description,
          disabled: props.disabled || o.disabled, checked: st[0] === o.value,
          onChange: function (v) { st[1](v); if (props.onChange) props.onChange(v); }
        });
      }))
    );
  }

  /* ---------- Switch ---------- */
  function Switch(props) {
    var id = useFieldId(props.id);
    var st = useControlled(props.checked, !!props.defaultChecked);
    var size = props.size || 'md';
    return h('label', { className: cx('pg-choice', 'pg-choice--switch', props.disabled && 'is-disabled', props.className), htmlFor: id },
      h('span', { className: 'pg-choice__control' },
        h('input', {
          id: id, type: 'checkbox', role: 'switch', className: 'pg-choice__input', name: props.name,
          checked: st[0], disabled: props.disabled, 'aria-checked': st[0],
          'aria-describedby': props.description ? id + '-desc' : undefined,
          onChange: function (e) { st[1](e.target.checked); if (props.onChange) props.onChange(e.target.checked, e); }
        }),
        h('span', { className: cx('pg-switch', 'pg-switch--' + size, st[0] && 'is-checked'), 'aria-hidden': true },
          h('span', { className: 'pg-switch__thumb' }))
      ),
      (props.label || props.description) ? h('span', { className: 'pg-choice__text' },
        props.label ? h('span', { className: 'pg-choice__label' }, props.label) : null,
        props.description ? h('span', { className: 'pg-choice__desc', id: id + '-desc' }, props.description) : null
      ) : null
    );
  }

  /* ---------- Banner / Alert: a callout with a shape-coded mark ---------- */
  var STATUS_ICON = { success: 'CheckCircle', warning: 'WarningCircle', alert: 'XCircle', info: 'Info', neutral: 'Info', highlight: 'Sparkle' };
  var TONE_ALIAS = { error: 'alert', danger: 'alert' };
  /* Phosphor Bold marks; each tone keeps its own outline, so meaning never depends on colour alone */
  var TONE_MARK = { alert: 'WarningOctagon', warning: 'Warning', info: 'Info', success: 'CheckCircle' };
  function AlertMark(props) {
    var tone = TONE_ALIAS[props.tone] || props.tone || 'warning';
    if (!TONE_MARK[tone]) tone = 'warning';
    return h('span', { className: cx('pg-alert-mark', 'pg-alert-mark--' + tone, props.className), 'aria-hidden': true },
      h(Icons[TONE_MARK[tone] || 'Warning'], { size: props.size || 20 }));
  }

  var TONE_LABEL = { alert: 'Error', warning: 'Warning', success: 'Success', info: 'Info' };
  function Banner(props) {
    var R = window.React;
    var tone = TONE_ALIAS[props.status || props.variant] || props.status || props.variant || 'warning';
    if (!TONE_MARK[tone]) tone = 'warning';
    var ls = R.useState(false), leaving = ls[0];
    var onClose = props.onClose;
    function close() {
      if (leaving) return;
      ls[1](true);
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(function () { if (onClose) onClose(); }, reduce ? 0 : 220);
    }
    return h('div', { className: cx('pg-alert-shell', leaving && 'is-leaving') },
      h('div', { className: 'pg-alert-shell__inner' },
        h('div', {
          role: tone === 'alert' || tone === 'warning' ? 'alert' : 'status',
          'data-slot': 'alert',
          className: cx('pg-alert', 'pg-alert--' + tone, 'pg-alert--' + (props.appearance || 'subtle'), props.className)
        },
          h('span', { className: 'pg-alert__mark', 'data-slot': 'alert-mark' }, props.icon || h(AlertMark, { tone: tone })),
          h('div', { className: 'pg-alert__body' },
            h('span', { className: 'pg-sr-only' }, TONE_LABEL[tone] + ': '),
            props.title ? h('p', { className: 'pg-alert__title', 'data-slot': 'alert-title' }, props.title) : null,
            props.children ? h('div', { className: 'pg-alert__desc', 'data-slot': 'alert-description' }, props.children) : null,
            props.action ? h('div', { className: 'pg-alert__actions', 'data-slot': 'alert-action' }, props.action) : null
          ),
          onClose ? h('button', { type: 'button', className: 'pg-alert__close', 'aria-label': 'Dismiss', onClick: close }, h(Icons.X, { size: 16 })) : null
        )));
  }

  /* ---------- Toast: stacked pills with an imperative toast() API ---------- */
  var TOAST_ICON = { success: 'CheckCircle', error: 'XCircle', warning: 'WarningCircle', info: 'Info', undone: 'ArrowCounterClockwise' };
  function toastIcon(state) {
    if (state === 'pending') return h(Spinner, { size: 'sm', color: 'currentColor', label: 'Loading' });
    var name = TOAST_ICON[state];
    return name ? h(Icons[name], { size: state === 'error' ? 20 : 16 }) : null;
  }
  /* blur-to-sharp reveal, word by word */
  function revealText(text) {
    if (typeof text !== 'string') return text;
    return text.split(/(\s+)/).map(function (w, i) {
      if (/^\s+$/.test(w)) return w;
      return h('span', { key: i, className: 'pg-toast__word', style: { animationDelay: (0.04 + (i / 2) * 0.02).toFixed(2) + 's' } }, w);
    });
  }

  /** The pill itself. Used by Toaster; also usable on its own for static layouts. */
  function Toast(props) {
    var state = props.state;
    var icon = props.icon || toastIcon(state);
    var action = props.action;
    var actionNode = action && action.label
      ? h('button', { type: 'button', className: 'pg-toast__action', onClick: function (e) { if (action.run) action.run(e); if (props.onAction) props.onAction(); } }, action.label)
      : action || null;
    return h('div', {
      className: cx('pg-toast', state && 'pg-toast--' + state, icon && 'has-icon', actionNode && 'has-action', props.description && 'has-desc', props.className),
      style: props.style
    },
      icon ? h('span', { key: 'i-' + state, className: 'pg-toast__icon' }, icon) : null,
      h('p', { key: 'm-' + props.message, className: 'pg-toast__msg' }, props.reveal === false ? props.message : revealText(props.message)),
      actionNode ? h('span', { className: 'pg-toast__act' }, actionNode) : null,
      props.description ? h('p', { key: 'd-' + props.description, className: 'pg-toast__desc' }, props.reveal === false ? props.description : revealText(props.description)) : null,
      props.countdown ? h('span', { key: 't-' + props.countdownKey, className: 'pg-toast__timer', 'aria-hidden': true, style: { animationDuration: props.countdown + 'ms', animationPlayState: props.paused ? 'paused' : 'running' } }) : null
    );
  }

  /* store shared by toast() and <Toaster> */
  var toastStore = { list: [], subs: [], seq: 0 };
  function toastEmit() { var l = toastStore.list.slice(); toastStore.subs.forEach(function (f) { f(l); }); }
  function toastNorm(m) { return typeof m === 'string' || m == null || window.React.isValidElement(m) ? { message: m } : m; }
  function toast(message, opts) {
    var o = Object.assign({}, toastNorm(message), opts || {});
    var id = o.id || 'toast-' + (++toastStore.seq);
    var item = {
      id: id, message: o.message, description: o.description, state: o.state, action: o.action,
      lifetime: o.lifetime, countdown: !!o.countdown, rev: (++toastStore.seq), closing: null
    };
    var i = toastStore.list.findIndex(function (t) { return t.id === id; });
    if (i >= 0) toastStore.list[i] = item; else toastStore.list.unshift(item);
    toastEmit();
    return id;
  }
  ['success', 'error', 'warning', 'info'].forEach(function (s) {
    toast[s] = function (m, o) { return toast(m, Object.assign({ state: s }, o)); };
  });
  toast.loading = function (m, o) { return toast(m, Object.assign({ state: 'pending' }, o)); };
  toast.dismiss = function (id, how) {
    var ids = id ? [id] : toastStore.list.map(function (t) { return t.id; });
    var changed = false;
    toastStore.list = toastStore.list.map(function (t) {
      if (ids.indexOf(t.id) === -1 || t.closing) return t;
      changed = true;
      return Object.assign({}, t, { closing: how || 'fade' });
    });
    if (!changed) return;
    toastEmit();
    setTimeout(function () {
      toastStore.list = toastStore.list.filter(function (t) { return ids.indexOf(t.id) === -1 || !t.closing; });
      toastEmit();
    }, how === 'swipe' ? 260 : 200);
  };
  /** An action that already happened, with a few seconds to take it back. */
  toast.undo = function (message, opts) {
    opts = opts || {};
    var id = opts.id || 'toast-' + (++toastStore.seq);
    return toast(message, {
      id: id, description: opts.description, lifetime: opts.duration || 5000, countdown: true,
      action: { label: opts.undoLabel || 'Undo', keepOpen: true, run: function () {
        if (opts.onUndo) opts.onUndo();
        toast(opts.undoneLabel || 'Undone', { id: id, state: 'undone', lifetime: 2000 });
      } }
    });
  };
  toast.promise = function (promise, msgs) {
    var id = toast(Object.assign(toastNorm(msgs.loading), { state: 'pending' }));
    function pick(m, v) { return toastNorm(typeof m === 'function' ? m(v) : m); }
    Promise.resolve(promise).then(
      function (v) { toast(Object.assign(pick(msgs.success, v), { id: id, state: 'success' })); },
      function (e) { toast(Object.assign(pick(msgs.error, e), { id: id, state: 'error' })); });
    return promise;
  };

  function toastLifetime(t) {
    if (t.state === 'pending') return 0;
    if (t.lifetime !== undefined) return t.lifetime;
    return t.action ? 6000 : t.description ? 4000 : 2400;
  }

  function ToastItem(props) {
    var R = window.React;
    var t = props.toast;
    var el = R.useRef(null);
    var remaining = R.useRef(0);
    var drag = R.useRef(null);
    var ds = R.useState(0), dx = ds[0], setDx = ds[1];
    var onHeight = props.onHeight;

    R.useLayoutEffect(function () {
      var node = el.current && el.current.firstChild;
      if (!node) return undefined;
      function measure() { onHeight(t.id, node.offsetHeight, node.offsetWidth); }
      measure();
      if (!window.ResizeObserver) return undefined;
      var ro = new ResizeObserver(measure);
      ro.observe(node);
      return function () { ro.disconnect(); };
    }, [t.id, onHeight]);

    /* timer: restarts when the toast is updated (e.g. pending -> success), pauses while read */
    R.useEffect(function () { remaining.current = toastLifetime(t); }, [t.rev]);
    R.useEffect(function () {
      if (props.paused || t.closing || !remaining.current) return undefined;
      var start = Date.now();
      var timer = setTimeout(function () { toast.dismiss(t.id); }, remaining.current);
      return function () { clearTimeout(timer); remaining.current = Math.max(0, remaining.current - (Date.now() - start)); };
    }, [props.paused, t.rev, t.closing]);

    function down(e) {
      if (!props.front || t.closing || e.button > 0 || (e.target.closest && e.target.closest('button'))) return;
      drag.current = { x: e.clientX, t: performance.now(), lastX: e.clientX, lastT: performance.now(), v: 0 };
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    function move(e) {
      var d = drag.current;
      if (!d) return;
      var now = performance.now();
      if (now > d.lastT) d.v = (e.clientX - d.lastX) / ((now - d.lastT) / 1000);
      d.lastX = e.clientX; d.lastT = now;
      setDx((e.clientX - d.x) * 0.6);
    }
    function up(e) {
      var d = drag.current;
      if (!d) return;
      drag.current = null;
      var moved = (e.clientX - d.x);
      if (Math.abs(moved) > 44 || Math.abs(d.v) > 380) {
        setDx(moved * 0.6 + (moved < 0 ? -24 : 24));
        toast.dismiss(t.id, 'swipe');
      } else setDx(0);
    }

    var style = props.style;
    return h('li', {
      className: cx('pg-toaster__item', props.front && 'is-front', t.closing && 'is-closing', t.closing === 'swipe' && 'is-swiped', props.hidden && 'is-hidden'),
      style: style, 'aria-hidden': props.hidden || undefined
    },
      h('div', {
        ref: el, className: 'pg-toaster__card',
        style: { transform: dx ? 'translateX(' + dx + 'px)' : undefined, transition: drag.current ? 'none' : undefined, height: props.forceSize && props.forceSize.h, width: props.forceSize && props.forceSize.w },
        onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up
      },
        h(Toast, {
          state: t.state, message: t.message, description: t.description, action: t.action,
          countdown: t.countdown && !t.closing ? toastLifetime(t) : 0, countdownKey: t.rev, paused: props.paused,
          onAction: function () { if (!(t.action && t.action.keepOpen)) toast.dismiss(t.id); }
        })
      )
    );
  }

  /** Mount once per app. Shows toasts made with SimpleDS.toast(). */
  function Toaster(props) {
    var R = window.React;
    var position = props.position || 'top-center';
    var top = position.indexOf('top') === 0;
    var ls = R.useState(toastStore.list.slice()), list = ls[0];
    var hs = R.useState({}), heights = hs[0], setHeights = hs[1];
    var es = R.useState(false), expanded = es[0], setExpanded = es[1];
    var vs = R.useState(typeof document !== 'undefined' && document.hidden), hidden = vs[0];

    R.useEffect(function () {
      toastStore.subs.push(ls[1]);
      ls[1](toastStore.list.slice());
      function vis() { vs[1](document.hidden); }
      document.addEventListener('visibilitychange', vis);
      return function () {
        toastStore.subs = toastStore.subs.filter(function (f) { return f !== ls[1]; });
        document.removeEventListener('visibilitychange', vis);
      };
    }, []);
    R.useEffect(function () { if (!list.length) setExpanded(false); }, [list.length]);
    /* mouseleave does not fire when the hovered toast is removed, so check the pointer directly */
    var secRef = R.useRef(null);
    R.useEffect(function () {
      if (!expanded) return undefined;
      function check(e) {
        var sec = secRef.current;
        if (sec && !sec.contains(e.target) && !sec.contains(document.activeElement)) setExpanded(false);
      }
      document.addEventListener('pointermove', check);
      document.addEventListener('pointerdown', check);
      return function () { document.removeEventListener('pointermove', check); document.removeEventListener('pointerdown', check); };
    }, [expanded]);
    var onHeight = R.useCallback(function (id, px, w) {
      setHeights(function (m) { var o = m[id]; if (o && o.h === px && o.w === w) return m; var n = Object.assign({}, m); n[id] = { h: px, w: w }; return n; });
    }, []);
    function hOf(id) { return (heights[id] && heights[id].h) || 36; }

    var live = list.filter(function (t) { return !t.closing; });
    var frontH = live.length ? hOf(live[0].id) : 36;
    var frontSize = live.length && heights[live[0].id];
    var dir = top ? 1 : -1;
    var offset = 0, liveIdx = 0;
    var items = list.map(function (t) {
      var i = t.closing ? Math.max(0, liveIdx - 1) : liveIdx++;
      var y, scale, opacity, forceSize;
      if (expanded) {
        y = offset; scale = 1; opacity = 1;
        if (!t.closing) offset += hOf(t.id) + 8;
      } else {
        y = i * 10; scale = 1 - i * 0.03; opacity = i < 3 ? 1 - i * 0.15 : 0;
        if (i > 0 && frontSize) forceSize = frontSize;
      }
      return h(ToastItem, {
        key: t.id, toast: t, front: i === 0 && !t.closing, hidden: !expanded && i >= 3,
        paused: expanded || hidden, onHeight: onHeight, forceSize: forceSize,
        style: {
          zIndex: 100 - i,
          transform: 'translateY(' + (dir * y) + 'px) scale(' + scale + ')',
          opacity: t.closing ? undefined : opacity
        }
      });
    });
    var stackH = expanded ? Math.max(0, offset - 8) : frontH + Math.min(Math.max(live.length - 1, 0), 2) * 10;

    return h('section', {
      ref: secRef, 'aria-label': 'Notifications', 'aria-live': 'polite',
      className: cx('pg-toaster', 'pg-toaster--' + position, expanded && 'is-expanded', props.className),
      onMouseEnter: function () { if (list.length) setExpanded(true); },
      onMouseLeave: function () { setExpanded(false); },
      onFocus: function () { setExpanded(true); },
      onBlur: function (e) { if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false); },
      onPointerDown: function (e) { if (e.pointerType !== 'mouse') setExpanded(true); },
      onKeyDown: function (e) { if (e.key === 'Escape' && live.length) toast.dismiss(live[0].id); }
    }, h('ol', { style: { height: list.length ? stackH : 0 } }, items));
  }

  /* ---------- Tooltip ---------- */
  function Tooltip(props) {
    var id = useFieldId(props.id);
    var s = window.React.useState(!!props.defaultOpen);
    var timer = window.React.useRef(null);
    var delay = props.delay === undefined ? 300 : props.delay;
    function show() { clearTimeout(timer.current); timer.current = setTimeout(function () { s[1](true); }, delay); }
    function hide() { clearTimeout(timer.current); s[1](false); }
    window.React.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
    var child = window.React.Children.only(props.children);
    var trigger = window.React.cloneElement(child, { 'aria-describedby': s[0] ? id : undefined });
    return h('span', {
      className: cx('pg-tooltip-wrap', props.className),
      onMouseEnter: show, onMouseLeave: hide, onFocus: function () { clearTimeout(timer.current); s[1](true); }, onBlur: hide,
      onKeyDown: function (e) { if (e.key === 'Escape') hide(); }
    },
      trigger,
      h('span', { role: 'tooltip', id: id, className: cx('pg-tooltip', 'pg-tooltip--' + (props.side || 'top'), s[0] && 'is-open') }, props.content)
    );
  }

  /* ---------- Skeleton and Spinner ---------- */
  function Skeleton(props) {
    var variant = props.variant || 'text';
    var lines = variant === 'text' ? (props.lines || 1) : 1;
    function bar(i) {
      var last = lines > 1 && i === lines - 1;
      return h('span', {
        key: i, 'aria-hidden': true, className: cx('pg-skeleton', 'pg-skeleton--' + variant, props.className),
        style: { width: last ? '60%' : props.width, height: props.height, borderRadius: props.radius }
      });
    }
    if (lines === 1) return bar(0);
    var out = [];
    for (var i = 0; i < lines; i++) out.push(bar(i));
    return h('span', { className: 'pg-skeleton-lines', 'aria-hidden': true }, out);
  }

  function Spinner(props) {
    var px = { sm: 16, md: 20, lg: 24 }[props.size || 'md'] || 20;
    return h('span', { role: 'status', 'aria-label': props.label || 'Loading', className: cx('pg-spinner', props.className), style: { width: px, height: px, color: props.color } },
      h('svg', { width: px, height: px, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 12, cy: 12, r: 9.5, stroke: 'currentColor', strokeOpacity: 0.16, strokeWidth: 3 }),
        h('path', { d: 'M12 2.5a9.5 9.5 0 0 1 9.5 9.5', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round' })
      )
    );
  }

  /* ---------- Modal (dialog) ---------- */
  function Modal(props) {
    var id = useFieldId(props.id);
    var panel = window.React.useRef(null);
    var onClose = props.onClose;
    var closeRef = window.React.useRef(onClose);
    closeRef.current = onClose;
    window.React.useEffect(function () {
      if (!props.open) return undefined;
      var prev = document.activeElement;
      var prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      var node = panel.current;
      var first = node && node.querySelector('[data-autofocus], input, textarea, select, button:not(.pg-modal__close), [href]');
      (first || node).focus();
      function onKey(e) {
        if (e.key === 'Escape' && closeRef.current) { e.stopPropagation(); closeRef.current(); }
        if (e.key === 'Tab' && node) {
          var f = node.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])');
          if (!f.length) return;
          var a = f[0], z = f[f.length - 1];
          if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
          else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
        }
      }
      document.addEventListener('keydown', onKey);
      return function () {
        document.removeEventListener('keydown', onKey);
        document.body.style.overflow = prevOverflow;
        if (prev && prev.focus) prev.focus();
      };
    }, [props.open]);
    if (!props.open) return null;
    var tree = h('div', { className: 'pg-modal', onMouseDown: function (e) { if (e.target === e.currentTarget && onClose && props.dismissible !== false) onClose(); } },
      h('div', {
        ref: panel, role: props.role || 'dialog', 'aria-modal': true, tabIndex: -1,
        'aria-labelledby': props.title ? id + '-title' : undefined, 'aria-describedby': props.description ? id + '-desc' : undefined,
        className: cx('pg-modal__panel', 'pg-modal__panel--' + (props.size || 'md'), props.className)
      },
        h('div', { className: 'pg-modal__head' },
          h('div', { className: 'pg-modal__heading' },
            props.title ? h('h2', { className: 'pg-modal__title', id: id + '-title' }, props.title) : null,
            props.description ? h('p', { className: 'pg-modal__desc', id: id + '-desc' }, props.description) : null
          ),
          onClose ? h('button', { type: 'button', className: 'pg-modal__close', 'aria-label': 'Close', onClick: onClose }, h(Icons.X, { size: 20 })) : null
        ),
        props.children ? h('div', { className: 'pg-modal__body' }, props.children) : null,
        props.footer ? h('div', { className: 'pg-modal__foot' }, props.footer) : null
      )
    );
    var RD = window.ReactDOM;
    return RD && RD.createPortal ? RD.createPortal(tree, document.body) : tree;
  }

  /* ---------- Card ---------- */
  function Card(props) {
    var hasHead = props.title || props.description || props.action;
    return h(props.as || 'section', Object.assign(passThrough(props, ['as', 'padding', 'className', 'title', 'description', 'action', 'children', 'footer', 'note', 'noteTone', 'noteAction']), { className: cx('pg-card', 'pg-card--pad-' + (props.padding || 'md'), props.className) }),
      hasHead ? h('div', { className: 'pg-card__head' },
        h('div', { className: 'pg-card__heading' },
          props.title ? h('h3', { className: 'pg-card__title' }, props.title) : null,
          props.description ? h('p', { className: 'pg-card__desc' }, props.description) : null
        ),
        props.action ? h('div', { className: 'pg-card__action' }, props.action) : null
      ) : null,
      props.children !== undefined ? h('div', { className: 'pg-card__body' }, props.children) : null,
      props.footer ? h('div', { className: 'pg-card__foot' }, props.footer) : null
    );
  }
  /* Card with a note band under it, as in a stat card: the white card sits on a soft tinted tray */
  var CardBase = Card;
  Card = function (props) {
    if (!props.note) return CardBase(props);
    var inner = Object.assign({}, props, { note: undefined, noteTone: undefined, noteAction: undefined, className: cx(props.className, 'pg-card--on-tray') });
    return h('div', { className: cx('pg-card-tray', 'pg-card-tray--' + (props.noteTone || 'neutral')) },
      h(CardBase, inner),
      h('div', { className: 'pg-card-tray__note' }, h('span', null, props.note), props.noteAction ? h('span', { className: 'pg-card-tray__action' }, props.noteAction) : null));
  };

  /* ---------- Avatar ---------- */
  function initialsOf(name) {
    if (!name) return '';
    var parts = String(name).trim().split(/\s+/);
    return ((parts[0] || '')[0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
  }
  var AVATAR_PX = { xs: 24, sm: 32, md: 40, lg: 48 };
  function Avatar(props) {
    var size = props.size || 'md';
    var s = window.React.useState(false);
    var failed = s[0];
    var px = AVATAR_PX[size] || 40;
    var content = props.src && !failed
      ? h('img', { src: props.src, alt: '', onError: function () { s[1](true); } })
      : props.name ? h('span', { className: 'pg-avatar__initials' }, initialsOf(props.name))
      : h(Icons.User, { size: Math.round(px * 0.5) });
    return h('span', {
      role: 'img', 'aria-label': props.name || 'Avatar',
      className: cx('pg-avatar', 'pg-avatar--' + size, props.className)
    }, content, props.status ? h('span', { className: 'pg-avatar__dot pg-avatar__dot--' + props.status, 'aria-hidden': true }) : null);
  }

  function AvatarGroup(props) {
    var items = window.React.Children.toArray(props.children);
    var max = props.max || items.length;
    var extra = items.length - max;
    return h('span', { className: cx('pg-avatar-group', props.className) },
      items.slice(0, max).map(function (c) { return window.React.cloneElement(c, { size: props.size || c.props.size }); }),
      extra > 0 ? h('span', { className: 'pg-avatar pg-avatar--' + (props.size || 'md') + ' pg-avatar--more', 'aria-label': extra + ' more' }, '+' + extra) : null
    );
  }

  /* ---------- Table ---------- */
  function Table(props) {
    var cols = props.columns || [];
    var s = window.React.useState(props.defaultSort || null); /* { key, dir: 'asc' | 'desc' } */
    var sort = s[0];
    var rows = props.rows || [];
    if (sort) {
      var col = cols.filter(function (c) { return c.key === sort.key; })[0];
      if (col) {
        var get = col.sortValue || function (r) { return r[col.key]; };
        rows = rows.slice().sort(function (a, b) {
          var x = get(a), y = get(b);
          var r = x < y ? -1 : x > y ? 1 : 0;
          return sort.dir === 'desc' ? -r : r;
        });
      }
    }
    function keyOf(r, i) { return props.rowKey ? (typeof props.rowKey === 'function' ? props.rowKey(r) : r[props.rowKey]) : i; }
    function toggle(c) {
      var next = !sort || sort.key !== c.key ? { key: c.key, dir: 'asc' } : sort.dir === 'asc' ? { key: c.key, dir: 'desc' } : null;
      s[1](next);
    }
    var head = h('thead', null, h('tr', null, cols.map(function (c) {
      var active = sort && sort.key === c.key;
      var label = c.sortable
        ? h('button', { type: 'button', className: 'pg-table__sort', onClick: function () { toggle(c); } },
            c.header,
            h('span', { className: cx('pg-table__sort-icon', active && 'is-active') }, h(active && sort.dir === 'desc' ? Icons.ArrowDown : Icons.ArrowUp, { size: 14 })))
        : c.header;
      return h('th', {
        key: c.key, scope: 'col', style: { width: c.width, textAlign: c.align || 'left' },
        'aria-sort': c.sortable ? (active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none') : undefined
      }, label);
    })));
    var body = h('tbody', null, rows.length ? rows.map(function (r, i) {
      return h('tr', {
        key: keyOf(r, i), className: props.onRowClick ? 'is-clickable' : undefined,
        tabIndex: props.onRowClick ? 0 : undefined,
        onClick: props.onRowClick ? function () { props.onRowClick(r); } : undefined,
        onKeyDown: props.onRowClick ? function (e) { if (e.key === 'Enter') props.onRowClick(r); } : undefined
      }, cols.map(function (c) {
        return h('td', { key: c.key, style: { textAlign: c.align || 'left' } }, c.render ? c.render(r) : r[c.key]);
      }));
    }) : h('tr', null, h('td', { colSpan: cols.length, className: 'pg-table__empty' }, props.empty || 'No results')));
    return h('div', { className: cx('pg-table-wrap', props.className) },
      h('div', { className: 'pg-table-scroll' },
        h('table', { className: cx('pg-table', 'pg-table--' + (props.density || 'md')) },
          props.caption ? h('caption', { className: 'pg-sr-only' }, props.caption) : null, head, body)),
      props.footer ? h('div', { className: 'pg-table__foot' }, props.footer) : null
    );
  }

  /* ---------- Pagination ---------- */
  function pageList(page, count) {
    if (count <= 7) { var a = []; for (var i = 1; i <= count; i++) a.push(i); return a; }
    var out = [1];
    var lo = Math.max(2, page - 1), hi = Math.min(count - 1, page + 1);
    if (page <= 3) { lo = 2; hi = 4; }
    if (page >= count - 2) { lo = count - 3; hi = count - 1; }
    if (lo > 2) out.push('gap-l');
    for (var p = lo; p <= hi; p++) out.push(p);
    if (hi < count - 1) out.push('gap-r');
    out.push(count);
    return out;
  }
  function Pagination(props) {
    var total = props.total || 0;
    var size = props.pageSize || 10;
    var count = Math.max(1, Math.ceil(total / size));
    var st = useControlled(props.page, props.defaultPage || 1);
    var page = Math.min(Math.max(1, st[0]), count);
    function go(p) { if (p < 1 || p > count || p === page) return; st[1](p); if (props.onChange) props.onChange(p); }
    var from = total ? (page - 1) * size + 1 : 0, to = Math.min(total, page * size);
    var prev = h('button', { type: 'button', className: 'pg-page-btn pg-page-btn--icon', 'aria-label': 'Previous page', disabled: page <= 1, onClick: function () { go(page - 1); } }, h(Icons.CaretLeft, { size: 16 }));
    var next = h('button', { type: 'button', className: 'pg-page-btn pg-page-btn--icon', 'aria-label': 'Next page', disabled: page >= count, onClick: function () { go(page + 1); } }, h(Icons.CaretRight, { size: 16 }));
    if ((props.variant || 'compact') === 'compact') {
      return h('nav', { 'aria-label': 'Pagination', className: cx('pg-pagination', props.className) },
        h('span', { className: 'pg-pagination__info', 'aria-live': 'polite' },
          h('span', null, 'Showing'), h('strong', null, from + '-' + to), h('span', null, 'of'), h('strong', null, total)),
        h('span', { className: 'pg-pagination__controls' }, prev, next));
    }
    return h('nav', { 'aria-label': 'Pagination', className: cx('pg-pagination', props.className) },
      h('span', { className: 'pg-pagination__controls' }, prev,
        pageList(page, count).map(function (p) {
          if (typeof p === 'string') return h('span', { key: p, className: 'pg-page-gap', 'aria-hidden': true }, '\u2026');
          return h('button', {
            key: p, type: 'button', className: cx('pg-page-btn', p === page && 'is-current'),
            'aria-current': p === page ? 'page' : undefined, 'aria-label': 'Page ' + p, onClick: function () { go(p); }
          }, p);
        }), next));
  }

  /* ---------- Sidebar ---------- */
  function SidebarSection(props) {
    return h('div', { className: cx('pg-side-section', props.className) },
      props.label ? h('p', { className: 'pg-side-section__label' }, props.label) : null,
      h('div', { className: 'pg-side-section__items' }, props.children));
  }
  function SidebarItem(props) {
    var tag = props.href && !props.disabled ? 'a' : 'button';
    return h(tag, {
      href: tag === 'a' ? props.href : undefined, type: tag === 'button' ? 'button' : undefined,
      disabled: tag === 'button' ? props.disabled : undefined,
      'aria-current': props.active ? 'page' : undefined,
      className: cx('pg-side-item', props.active && 'is-active', props.disabled && 'is-disabled', props.className),
      onClick: props.onClick
    },
      props.icon ? h('span', { className: 'pg-side-item__icon' }, props.icon) : null,
      h('span', { className: 'pg-side-item__label' }, props.children),
      props.count !== undefined ? h('span', { className: 'pg-side-item__count' }, props.count) : null
    );
  }

  /* ---------- Breadcrumb ---------- */
  function Breadcrumb(props) {
    var items = props.items || [];
    var max = props.maxItems;
    var shown = items.map(function (it, i) { return { it: it, i: i }; });
    if (max && items.length > max) {
      shown = [shown[0], { gap: true }].concat(shown.slice(items.length - (max - 1)));
    }
    return h('nav', { 'aria-label': 'Breadcrumb', className: cx('pg-breadcrumb', props.className) },
      h('ol', null, shown.map(function (s, k) {
        var sep = k > 0 ? h('span', { className: 'pg-breadcrumb__sep', 'aria-hidden': true }, h(Icons.CaretRight, { size: 14 })) : null;
        if (s.gap) return h('li', { key: 'gap' }, sep, h('span', { className: 'pg-breadcrumb__gap' }, '\u2026'));
        var last = s.i === items.length - 1;
        var it = s.it;
        var node = last
          ? h('span', { className: 'pg-breadcrumb__current', 'aria-current': 'page' }, it.label)
          : it.href ? h('a', { className: 'pg-breadcrumb__link', href: it.href, onClick: it.onClick }, it.label)
          : h('button', { type: 'button', className: 'pg-breadcrumb__link', onClick: it.onClick }, it.label);
        return h('li', { key: s.i }, sep, node);
      }))
    );
  }

  /* ---------- ThinkingMark: one dot opens into four, lines run out and back to the centre ---------- */
  function ThinkingMark(props) {
    var size = props.size || 20;
    var reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dur = '1.6s';
    var arms = [45, 135, 225, 315].map(function (deg, i) {
      var begin = (i * 0.08).toFixed(2) + 's';
      var spline = { calcMode: 'spline', keyTimes: '0;0.4;0.6;1', keySplines: '0.32 0.72 0 1;0 0 1 1;0.32 0 0.67 0' };
      return h('g', { key: deg, transform: 'rotate(' + deg + ')' },
        h('line', { x1: 0, y1: 0, x2: reduce ? 6 : 0, y2: 0, stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeOpacity: 0.45 },
          reduce ? null : h('animate', Object.assign({ attributeName: 'x2', values: '0;6.5;6.5;0', dur: dur, begin: begin, repeatCount: 'indefinite' }, spline))),
        h('circle', { cx: reduce ? 6 : 0, cy: 0, r: 1.7, fill: 'currentColor' },
          reduce ? null : h('animate', Object.assign({ attributeName: 'cx', values: '0;6.5;6.5;0', dur: dur, begin: begin, repeatCount: 'indefinite' }, spline))));
    });
    return h('span', { className: cx('pg-thinking-mark', props.className), role: props.label ? 'img' : undefined, 'aria-label': props.label, 'aria-hidden': props.label ? undefined : true, style: { color: props.color } },
      h('svg', { width: size, height: size, viewBox: '-10 -10 20 20' },
        h('g', null,
          reduce ? null : h('animateTransform', { attributeName: 'transform', type: 'rotate', values: '0;0;90', keyTimes: '0;0.6;1', dur: dur, repeatCount: 'indefinite' }),
          arms,
          h('circle', { cx: 0, cy: 0, r: 2.2, fill: 'currentColor' },
            reduce ? null : h('animate', { attributeName: 'r', values: '2.2;1.4;1.4;2.2', keyTimes: '0;0.4;0.6;1', dur: dur, repeatCount: 'indefinite' })))));
  }

  /* ======================================================================
     AI agent components: built from Card, Button, Avatar, StatusPill, Chip and Spinner
     ====================================================================== */
  function fmtDuration(ms) {
    if (ms == null) return '';
    if (ms < 1000) return Math.round(ms) + 'ms';
    var s = ms / 1000;
    if (s < 60) return (s < 10 ? s.toFixed(1) : Math.round(s)) + 's';
    return Math.floor(s / 60) + 'm ' + Math.round(s % 60) + 's';
  }
  function fmtTokens(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 ? 1 : 0) + 'M';
    if (n >= 1000) return Math.round(n / 1000) + 'k';
    return String(n);
  }
  /** An agent is shown with the same round Avatar as people. */
  function AgentBadge(props) {
    var a = props.agent || {};
    return h(Avatar, { name: a.name, src: a.avatar, size: props.size || 'sm', className: props.className });
  }
  /* collapsible region that animates its height */
  function Collapse(props) {
    return h('div', { className: cx('pg-collapse', props.open && 'is-open'), 'aria-hidden': !props.open || undefined, id: props.id },
      h('div', { className: 'pg-collapse__inner' }, props.children));
  }

  /* ---------- ThinkingState ---------- */
  function ThinkingState(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var done = props.status === 'done';
    var os = R.useState(props.defaultOpen !== undefined ? props.defaultOpen : !done), open = os[0];
    R.useEffect(function () { if (done && props.autoCollapse !== false) os[1](false); }, [done]);
    var steps = props.steps || [];
    var label = done ? (props.doneLabel || ('Thought for ' + fmtDuration(props.duration || 0))) : (props.label || 'Thinking');
    var indicator = done ? h(Icons.Brain, { size: 16 }) : h(ThinkingMark, { size: 18 });
    return h('div', { className: cx('pg-think', done ? 'is-done' : 'is-thinking', props.className) },
      h(Button, {
        variant: 'ghost', size: 'sm', className: 'pg-think__head', icon: indicator,
        'aria-expanded': steps.length ? open : undefined, 'aria-controls': steps.length ? id : undefined,
        onClick: function () { if (steps.length) os[1](!open); }
      },
        h('span', { className: 'pg-think__label', 'aria-live': 'polite' }, label),
        steps.length ? h('span', { className: 'pg-think__caret' }, h(Icons.CaretDown, { size: 14 })) : null),
      steps.length ? h(Collapse, { open: open, id: id },
        h('ol', { className: 'pg-think__steps' }, steps.map(function (s, i) {
          var st = s.status || (done ? 'done' : i === steps.length - 1 ? 'active' : 'done');
          return h('li', { key: s.id || i, className: 'pg-think__step is-' + st },
            s.icon ? h('span', { className: 'pg-think__icon is-' + (s.tone || 'neutral'), 'aria-hidden': true }, s.icon)
              : h('span', { className: 'pg-think__marker', 'aria-hidden': true }, st === 'done' ? h(Icons.Check, { size: 10 }) : null),
            h('span', { className: 'pg-think__text' }, s.label, s.detail ? h('span', { className: 'pg-think__detail' }, s.detail) : null));
        }))) : null
    );
  }

  /* ---------- ToolCall ---------- */
  function codeText(v) { return typeof v === 'string' ? v : JSON.stringify(v, null, 2); }
  function ToolCall(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var status = props.status || 'running';
    var os = R.useState(!!props.defaultOpen), open = os[0];
    var statusNode = status === 'running'
      ? h(StatusPill, { status: 'neutral', appearance: 'plain', icon: h('span', { className: 'pg-tool__spin', role: 'status', 'aria-label': 'Running' }, h(Icons.CircleDashed, { size: 16 })) }, 'Running')
      : status === 'error' ? h(StatusPill, { status: 'alert' }, 'Failed')
      : h(StatusPill, { status: 'neutral', appearance: 'plain' }, props.duration != null ? fmtDuration(props.duration) : 'Done');
    var hasBody = props.input !== undefined || props.output !== undefined || props.error;
    return h('div', { className: cx('pg-tool', 'is-' + status, open && 'is-open', props.className) },
      h('button', { type: 'button', className: 'pg-tool__head', 'aria-expanded': hasBody ? open : undefined, 'aria-controls': hasBody ? id : undefined, disabled: !hasBody, onClick: function () { os[1](!open); } },
        h('span', { className: 'pg-tool__icon is-' + (props.tone || 'neutral') }, props.icon || h(Icons.Wrench, { size: 20 })),
        h('span', { className: 'pg-tool__title' },
          h('span', { className: 'pg-tool__name' }, props.name),
          props.summary ? h('span', { className: 'pg-tool__summary' }, props.summary) : null),
        h('span', { className: 'pg-tool__status', 'aria-live': 'polite' }, statusNode),
        hasBody ? h('span', { className: 'pg-tool__caret' }, h(Icons.CaretDown, { size: 14 })) : null
      ),
      hasBody ? h(Collapse, { open: open, id: id },
        h('div', { className: 'pg-tool__body' },
          props.input !== undefined ? h('div', { className: 'pg-tool__section' }, h('span', { className: 'pg-tool__label' }, 'Input'), h('pre', { className: 'pg-code' }, codeText(props.input))) : null,
          props.error ? h('div', { className: 'pg-tool__section' }, h('span', { className: 'pg-tool__label' }, 'Error'), h('pre', { className: 'pg-code pg-code--error' }, codeText(props.error)))
            : props.output !== undefined ? h('div', { className: 'pg-tool__section' }, h('span', { className: 'pg-tool__label' }, 'Output'), h('pre', { className: 'pg-code' }, codeText(props.output))) : null
        )) : null
    );
  }

  /* ---------- ApprovalRequest: tray + white card, full-width actions ----------
     status: pending → approved, or processing → done (a failed run returns to pending with the error); rejected.
     Draft-message mode (props.message): pending → editing → sent, or discarded. */
  var RISK = { low: ['completed', 'Low risk'], medium: ['pending', 'Medium risk'], high: ['alert', 'High risk'] };
  function ApprovalRequest(props) {
    var R = window.React;
    var msg = props.message || null;
    var hold = props.hold !== undefined ? props.hold : props.risk === 'high';
    var holdMs = props.holdMs || 800;
    var ss = useControlled(props.status, 'pending'), status = ss[0];
    var hs = R.useState(false), holding = hs[0];
    var es = R.useState(null), err = es[0];
    var ds = R.useState(msg ? msg.body : ''), draft = ds[0];
    var timer = R.useRef(null), undoT = R.useRef(null);
    R.useEffect(function () { return function () { clearTimeout(timer.current); clearTimeout(undoT.current); }; }, []);
    function set(s) { ss[1](s); if (props.onStatusChange) props.onStatusChange(s); }
    function run() {
      es[1](null);
      var res = props.onApprove ? props.onApprove(msg ? draft : undefined) : null;
      if (res && typeof res.then === 'function') {
        set('processing');
        res.then(function () { es[1](null); set(msg ? 'sent' : 'done'); }, function (e) { es[1](props.errorText || (e && e.message) || 'Something went wrong. Nothing was changed.'); set(msg ? 'editing' : 'pending'); });
      } else set(msg ? 'sent' : 'approved');
    }
    function startHold() {
      if (status !== 'pending' || holding) return;
      hs[1](true);
      timer.current = setTimeout(function () { hs[1](false); run(); }, holdMs);
    }
    function cancelHold() { clearTimeout(timer.current); hs[1](false); }
    var agent = props.agent || {};
    var risk = RISK[props.risk];
    var pill = {
      pending: risk ? [risk[0], risk[1], !!msg] : null,
      editing: ['info', 'Editing', true],
      approved: ['completed', 'Approved', true],
      processing: ['info', props.processingPill || 'Processing', true],
      done: ['completed', props.doneLabel || 'Done', true],
      sent: ['completed', 'Sent', true],
      rejected: ['neutral', 'Rejected', true],
      discarded: ['neutral', 'Discarded', true]
    }[status];
    var rows = (msg ? [{ label: 'To', value: msg.to }, { label: 'Subject', value: msg.subject }] : (props.details || [])).filter(function (d) { return d && d.value != null; });
    if (status === 'done' && props.doneDetail) rows = rows.concat([props.doneDetail]);
    var dim = status === 'discarded';

    function result(icon, text, tone, extra) {
      return h('div', { className: cx('pg-approval__result', tone && 'is-' + tone), role: 'status' }, h('span', { className: 'pg-approval__result-text' }, icon, h('span', null, text)), extra || null);
    }
    var approveBtn = h(Button, {
      key: 'a', block: true, className: cx(hold && 'pg-hold', holding && 'is-holding'), style: hold ? { '--hold': holdMs + 'ms' } : undefined,
      onClick: hold ? undefined : run,
      onPointerDown: hold ? function (e) { if (e.button === 0) startHold(); } : undefined,
      onPointerUp: hold ? cancelHold : undefined, onPointerLeave: hold ? cancelHold : undefined, onPointerCancel: hold ? cancelHold : undefined,
      onKeyDown: hold ? function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); startHold(); } } : undefined,
      onKeyUp: hold ? function (e) { if (e.key === ' ' || e.key === 'Enter') cancelHold(); } : undefined,
      onContextMenu: hold ? function (e) { e.preventDefault(); } : undefined
    }, props.approveLabel || (msg ? 'Send reply' : hold ? 'Hold to approve' : 'Approve'));

    var foot;
    if (status === 'pending') {
      foot = [approveBtn, msg
        ? h(Button, { key: 'e', variant: 'ghost', block: true, onClick: function () { set('editing'); } }, props.editLabel || 'Edit draft')
        : h(Button, { key: 'r', variant: 'ghost', block: true, onClick: function () { set('rejected'); if (props.onReject) props.onReject(); } }, props.rejectLabel || 'Reject')];
    } else if (status === 'editing') {
      foot = [h(Button, { key: 's', block: true, disabled: !draft.trim(), onClick: run }, props.sendEditedLabel || 'Send edited reply'),
        h(Button, { key: 'd', variant: 'ghost', block: true, onClick: function () { ds[1](msg.body); set('pending'); } }, 'Discard edits')];
    } else if (status === 'approved') foot = result(h(Icons.Check, { size: 20 }), props.approvedNote || 'Approved');
    else if (status === 'processing') foot = result(h(Spinner, { size: 'sm', color: 'currentColor', label: 'Working' }), props.processingLabel || (msg ? 'Sending…' : 'Working on it…'), 'muted');
    else if (status === 'done') foot = props.doneAction
      ? h('div', { className: 'pg-approval__result' }, h(Button, { variant: 'link', icon: props.doneAction.icon, onClick: props.doneAction.onClick }, props.doneAction.label))
      : result(h(Icons.CheckCircle, { size: 20 }), props.doneNote || 'Done', 'positive');
    else if (status === 'sent') foot = result(h(Icons.CheckCircle, { size: 16 }), props.sentNote || 'Sent just now', 'positive',
      props.onUndo ? h(Button, { variant: 'secondary', size: 'sm', onClick: function () { props.onUndo(); set('pending'); } }, 'Undo send') : null);
    else if (status === 'rejected') foot = result(h(Icons.X, { size: 20 }), props.rejectedNote || 'Rejected');
    else if (status === 'discarded') foot = result(h(Icons.XCircle, { size: 16 }), props.discardedNote || 'Discarded. The agent won’t send this reply.', 'muted');

    var failText = (status === 'pending' || status === 'editing') ? err : null;
    return h('div', { role: 'group', 'aria-label': typeof props.title === 'string' ? props.title : undefined, className: cx('pg-approval', 'is-' + status, props.className) },
      h('div', { className: 'pg-approval__head' },
        h('div', { className: 'pg-approval__heading' },
          h('p', { className: 'pg-approval__eyebrow' }, (agent.name || 'Agent') + (msg ? ' wants to send' : ' wants to')),
          h('p', { className: 'pg-approval__title' }, props.title)),
        pill ? h(StatusPill, { key: status, status: pill[0], appearance: pill[2] ? 'plain' : undefined, className: 'pg-approval__pill' }, pill[1]) : null),
      h('div', { className: cx('pg-approval__card', dim && 'is-dim') },
        props.description ? h('p', { className: 'pg-approval__desc' }, props.description) : null,
        rows.length ? h('dl', { className: 'pg-approval__details' }, rows.map(function (d, i) {
          return h('div', { key: i, className: 'pg-approval__row' }, h('dt', null, d.label), h('dd', null, d.value));
        })) : null,
        msg ? h('hr', { className: 'pg-approval__rule' }) : null,
        msg ? (status === 'editing'
          ? h('div', { className: 'pg-approval__edit' },
              h('textarea', { className: 'pg-approval__field', value: draft, maxLength: msg.maxLength || 1000, rows: 5, 'aria-label': 'Message', autoFocus: props.status === undefined, onChange: function (e) { ds[1](e.target.value); } }),
              h('div', { className: 'pg-approval__hint' }, h('span', null, draft !== msg.body ? 'You edited the agent’s draft' : 'Edit the draft before it goes out'), h('span', null, draft.length + ' / ' + (msg.maxLength || 1000).toLocaleString('en-US'))))
          : h('p', { className: 'pg-approval__body' }, draft)) : null),
      failText ? h('p', { className: 'pg-approval__error', role: 'alert' }, h(Icons.WarningCircle, { size: 16 }), h('span', null, failText)) : null,
      h('div', { className: 'pg-approval__foot' }, foot)
    );
  }

  /* ---------- DraftMessage: an ApprovalRequest for an email or reply the agent drafted ---------- */
  function DraftMessage(props) {
    var rest = Object.assign({}, props, { message: { to: props.to, subject: props.subject, body: props.body || '', maxLength: props.maxLength } });
    delete rest.to; delete rest.subject; delete rest.body; delete rest.maxLength;
    return h(ApprovalRequest, rest);
  }

  /* ---------- StreamingMessage ---------- */
  function StreamingMessage(props) {
    var role = props.role || 'assistant';
    if (role === 'user') {
      return h('div', { className: cx('pg-msg', 'pg-msg--user', props.className) }, h('div', { className: 'pg-msg__bubble' }, props.text || props.children));
    }
    var text = props.text || '';
    var parts = text.split(/(\s+)/);
    var sources = props.sources || [];
    return h('div', { className: cx('pg-msg', 'pg-msg--assistant', props.streaming && 'is-streaming', props.className), 'aria-busy': props.streaming || undefined },
      props.agent ? h('div', { className: 'pg-msg__who' }, h(AgentBadge, { agent: props.agent, size: 'xs' }), h('span', null, props.agent.name)) : null,
      h('p', { className: 'pg-msg__text' },
        parts.map(function (w, i) { return /^\s+$/.test(w) ? w : h('span', { key: i, className: 'pg-msg__word' }, w); }),
        props.streaming ? h('span', { className: 'pg-msg__caret', 'aria-hidden': true }) : null),
      !props.streaming && sources.length ? h('div', { className: 'pg-msg__sources' }, sources.map(function (s, i) {
        return h(Chip, {
          key: i, size: 'sm', href: s.url, target: s.url ? '_blank' : undefined, title: s.title,
          className: 'pg-source', style: { animationDelay: (i * 60) + 'ms' },
          icon: h('span', { className: 'pg-source__num' }, i + 1)
        }, s.domain || s.title);
      })) : null
    );
  }

  /* ---------- AgentRunTimeline ---------- */
  var RUN_ICON = { done: 'CheckCircle', failed: 'XCircle', skipped: 'Minus', pending: 'CircleDashed' };
  function AgentRunTimeline(props) {
    var steps = props.steps || [];
    var total = props.total || steps.reduce(function (m, s) { return Math.max(m, (s.start || 0) + (s.duration || 0)); }, 0) || 1;
    var failed = steps.filter(function (s) { return s.status === 'failed'; }).length;
    var running = steps.some(function (s) { return s.status === 'running'; });
    var pill = running ? h(StatusPill, { status: 'info', icon: h(Spinner, { size: 'sm', color: 'currentColor' }) }, 'Running')
      : failed ? h(StatusPill, { status: 'alert' }, failed + ' failed') : h(StatusPill, { status: 'completed' }, 'Completed');
    return h(Card, {
      padding: 'sm', className: cx('pg-run', props.className),
      title: props.title || 'Run', description: steps.length + ' steps · ' + fmtDuration(total), action: pill
    },
      h('ol', { className: 'pg-run__rows' }, steps.map(function (s, i) {
        var st = s.status || 'done';
        var left = ((s.start || 0) / total) * 100, width = Math.max(((s.duration || 0) / total) * 100, 0.8);
        var delay = Math.round(((s.start || 0) / total) * 600) + 'ms';
        return h('li', { key: s.id || i, className: 'pg-run__row is-' + st, style: { '--d': delay } },
          h('span', { className: 'pg-run__icon' }, st === 'running' ? h(Spinner, { size: 'sm', label: 'Running' }) : h(Icons[RUN_ICON[st]] || Icons.CircleDashed, { size: 16 })),
          h('span', { className: 'pg-run__label' }, h('span', { className: 'pg-run__name' }, s.label), s.detail ? h('span', { className: 'pg-run__detail' }, s.detail) : null),
          h('span', { className: 'pg-run__track', 'aria-hidden': true }, h('span', { className: 'pg-run__bar', style: { left: left + '%', width: width + '%' } })),
          h('span', { className: 'pg-run__dur' }, st === 'pending' ? '—' : fmtDuration(s.duration)));
      }))
    );
  }

  /* ---------- AgentHandoff ---------- */
  function AgentHandoff(props) {
    var status = props.status || 'transferring';
    function side(a, cls, mark) {
      a = a || {};
      return h('div', { className: 'pg-handoff__agent ' + cls },
        h('span', { className: 'pg-handoff__badge' }, h(AgentBadge, { agent: a, size: 'md' }), mark),
        h('span', { className: 'pg-handoff__who' }, h('span', { className: 'pg-handoff__name' }, a.name), a.role ? h('span', { className: 'pg-handoff__role' }, a.role) : null));
    }
    return h(Card, { padding: 'sm', as: 'div', role: 'status', className: cx('pg-handoff', 'is-' + status, props.className) },
      h('div', { className: 'pg-handoff__lane' },
        side(props.from, 'is-from'),
        h('div', { className: 'pg-handoff__wire', 'aria-hidden': true },
          h('span', { className: 'pg-handoff__line' }),
          h('span', { className: 'pg-handoff__packet' }, h(Icons.FileText, { size: 12 }))),
        side(props.to, 'is-to', status === 'done' ? h('span', { className: 'pg-handoff__check' }, h(Icons.Check, { size: 10 })) : null)),
      h('p', { className: 'pg-sr-only' }, status === 'done' ? (props.to && props.to.name) + ' has the task.' : 'Handing off to ' + (props.to && props.to.name) + '.'),
      (props.summary || (props.context && props.context.length)) ? h('div', { key: status === 'pending' ? 'p' : 'c', className: 'pg-handoff__ctx' },
        h('p', { className: 'pg-handoff__ctx-title' }, status === 'done' ? 'Context handed over' : 'Passing context'),
        props.summary ? h('p', { className: 'pg-handoff__summary' }, props.summary) : null,
        props.context && props.context.length ? h('dl', { className: 'pg-handoff__list' }, props.context.map(function (c, i) {
          return h('div', { key: i }, h('dt', null, c.label), h('dd', null, c.value));
        })) : null) : null
    );
  }

  /* ---------- ContextMeter ---------- */
  function ContextMeter(props) {
    var limit = props.limit || 200000;
    var segs = props.segments || [];
    var used = props.used != null ? props.used : segs.reduce(function (n, s) { return n + (s.tokens || 0); }, 0);
    var pct = Math.min(100, (used / limit) * 100);
    var level = pct >= 95 ? 'alert' : pct >= (props.warnAt || 80) ? 'warning' : 'ok';
    var forgetAt = (props.forgetAt || 0.9) * limit;
    var overflow = used - forgetAt;
    var items = props.items || [];
    var acc = 0;
    var marked = items.map(function (it) {
      var drop = overflow > 0 && acc < overflow;
      acc += it.tokens || 0;
      return Object.assign({}, it, { drop: drop });
    });
    var value = h('p', { className: 'pg-ctx__value' }, h('strong', null, Math.round(pct) + '%'), ' · ' + fmtTokens(used) + ' / ' + fmtTokens(limit));
    return h(Card, { padding: 'sm', className: cx('pg-ctx', 'is-' + level, props.className), title: props.label || 'Context window', action: value },
      h('div', { className: 'pg-ctx__bar', role: 'meter', 'aria-valuemin': 0, 'aria-valuemax': limit, 'aria-valuenow': used, 'aria-label': props.label || 'Context window' },
        segs.map(function (s, i) {
          return h('span', { key: s.label, className: 'pg-ctx__seg is-' + (s.tone || 'chat'), style: { width: ((s.tokens / limit) * 100) + '%', transitionDelay: (i * 60) + 'ms' }, title: s.label + ': ' + fmtTokens(s.tokens) });
        }),
        h('span', { className: 'pg-ctx__limit', style: { left: (forgetAt / limit) * 100 + '%' }, title: 'Older content is dropped past this point' })),
      segs.length ? h('ul', { className: 'pg-ctx__legend' }, segs.map(function (s) {
        return h('li', { key: s.label }, h('i', { className: 'is-' + (s.tone || 'chat') }), s.label, h('span', null, fmtTokens(s.tokens)));
      })) : null,
      marked.length ? h('div', { className: 'pg-ctx__items' },
        h('p', { className: 'pg-ctx__sub' }, overflow > 0 ? 'Will be forgotten first' : 'Oldest in context'),
        h('ul', null, marked.map(function (it, i) {
          return h('li', { key: it.id || i, className: it.drop ? 'is-dropping' : undefined },
            h('span', { className: 'pg-ctx__item-label' }, it.label), h('span', { className: 'pg-ctx__item-tokens' }, fmtTokens(it.tokens || 0)));
        }))) : null
    );
  }

  /* ---------- RollingNumber + ModelPicker ---------- */
  function RollingNumber(props) {
    var str = String(props.value);
    var chars = str.split('');
    return h('span', { className: cx('pg-roll', props.className), 'aria-label': str },
      chars.map(function (c, i) {
        var key = chars.length - i; /* keyed from the right so columns stay put */
        if (!/[0-9]/.test(c)) return h('span', { key: 'c' + key, className: 'pg-roll__char', 'aria-hidden': true }, c);
        return h('span', { key: 'd' + key, className: 'pg-roll__digit', 'aria-hidden': true },
          h('span', { className: 'pg-roll__col', style: { transform: 'translateY(' + (-Number(c) * 10) + '%)' } },
            '0123456789'.split('').map(function (d) { return h('span', { key: d }, d); })));
      }));
  }
  function ModelPicker(props) {
    var models = props.models || [];
    var st = useControlled(props.value, props.defaultValue || (models[0] && models[0].id));
    var name = useFieldId(props.name);
    var cur = models.filter(function (m) { return m.id === st[0]; })[0] || models[0] || {};
    var est = props.estimate || { inputTokens: 20000, outputTokens: 2000 };
    var cost = cur.cost != null ? cur.cost : ((est.inputTokens * (cur.inputPrice || 0)) + (est.outputTokens * (cur.outputPrice || 0))) / 1e6;
    var costStr = '$' + (cost < 1 ? cost.toFixed(3) : cost.toFixed(2));
    return h('div', { className: cx('pg-models', props.className) },
      h('div', { role: 'radiogroup', 'aria-label': props.label || 'Model', className: 'pg-models__list' }, models.map(function (m) {
        var on = m.id === cur.id;
        return h('label', { key: m.id, className: cx('pg-model', on && 'is-selected') },
          h('span', { className: 'pg-choice__control' },
            h('input', { type: 'radio', className: 'pg-choice__input', name: name, value: m.id, checked: on, onChange: function () { st[1](m.id); if (props.onChange) props.onChange(m.id); } }),
            h('span', { className: cx('pg-radio', on && 'is-checked'), 'aria-hidden': true })),
          h('span', { className: 'pg-model__main' },
            h('span', { className: 'pg-model__name' }, m.name, m.badge ? h(StatusPill, { status: 'highlight' }, m.badge) : null),
            m.description ? h('span', { className: 'pg-model__desc' }, m.description) : null),
          h('span', { className: 'pg-model__meta' },
            h('span', { className: 'pg-model__speed', title: 'Speed', 'aria-label': 'Speed ' + (m.speed || 1) + ' of 3' },
              [1, 2, 3].map(function (n) { return h('span', { key: n, className: n <= (m.speed || 1) ? 'is-on' : undefined }, h(Icons.Lightning, { size: 12 })); })),
            m.inputPrice != null ? h('span', { className: 'pg-model__price', title: 'Price per 1M input / output tokens' }, '$' + m.inputPrice + ' in · $' + m.outputPrice + ' out') : null));
      })),
      h('div', { className: 'pg-models__estimate', 'aria-live': 'polite' },
        h('span', { className: 'pg-models__est-label' }, props.estimateLabel || 'Estimated cost per run'),
        h('span', { className: 'pg-models__est-value' }, h(RollingNumber, { value: costStr }),
          cur.latency ? h('span', { className: 'pg-models__latency' }, h(Icons.Timer, { size: 14 }), '≈ ' + cur.latency) : null))
    );
  }

  /* ---------- AgentInbox ---------- */
  function InboxCard(props) {
    var R = window.React;
    var it = props.item;
    var ds = R.useState(0), dx = ds[0];
    var drag = R.useRef(null);
    var leaving = props.leaving;
    function down(e) {
      if (leaving || e.button > 0 || (e.target.closest && e.target.closest('button'))) return;
      drag.current = { x: e.clientX, lx: e.clientX, lt: performance.now(), v: 0 };
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    function move(e) {
      var d = drag.current; if (!d) return;
      var now = performance.now();
      if (now > d.lt) d.v = (e.clientX - d.lx) / ((now - d.lt) / 1000);
      d.lx = e.clientX; d.lt = now;
      ds[1](e.clientX - d.x);
    }
    function up(e) {
      var d = drag.current; if (!d) return;
      drag.current = null;
      var m = e.clientX - d.x;
      if (m > 96 || d.v > 600) props.onDecide('approve');
      else if (m < -96 || d.v < -600) props.onDecide('reject');
      else ds[1](0);
    }
    var x = leaving === 'approve' ? '110%' : leaving === 'reject' ? '-110%' : dx + 'px';
    var dir = dx > 24 ? 'approve' : dx < -24 ? 'reject' : null;
    return h('li', { className: cx('pg-inbox__item', leaving && 'is-leaving') },
      h('div', { className: 'pg-inbox__inner' },
        h('div', { className: cx('pg-inbox__under', 'is-' + (leaving || dir || 'idle')), 'aria-hidden': true },
          h('span', { className: 'pg-inbox__hint is-approve' }, h(Icons.Check, { size: 16 }), 'Approve'),
          h('span', { className: 'pg-inbox__hint is-reject' }, 'Reject', h(Icons.X, { size: 16 }))),
        h(Card, {
          padding: 'sm', as: 'div', className: 'pg-inbox__card',
          style: { transform: 'translateX(' + x + ')', transition: drag.current ? 'none' : undefined },
          onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up
        },
          h('div', { className: 'pg-inbox__top' },
            h(AgentBadge, { agent: it.agent, size: 'xs' }),
            h('span', { className: 'pg-inbox__agent' }, (it.agent && it.agent.name) || 'Agent'),
            it.kind ? h(StatusPill, { status: 'neutral', icon: false }, it.kind) : null,
            it.time ? h('span', { className: 'pg-inbox__time' }, it.time) : null),
          h('p', { className: 'pg-inbox__title' }, it.title),
          it.description ? h('p', { className: 'pg-inbox__desc' }, it.description) : null,
          h('div', { className: 'pg-inbox__actions' },
            it.meta ? h('span', { className: 'pg-inbox__meta' }, it.meta) : null,
            h(Button, { size: 'sm', variant: 'secondary', onClick: function () { props.onDecide('reject'); } }, 'Reject'),
            h(Button, { size: 'sm', onClick: function () { props.onDecide('approve'); } }, 'Approve')))
      ));
  }
  function AgentInbox(props) {
    var R = window.React;
    var ls = R.useState({}), leaving = ls[0];
    var gs = R.useState({}), gone = gs[0];
    var items = (props.items || []).filter(function (it) { return !gone[it.id]; });
    var pending = items.filter(function (it) { return !leaving[it.id]; }).length;
    function decide(it, d) {
      if (leaving[it.id]) return;
      ls[1](function (m) { var n = Object.assign({}, m); n[it.id] = d; return n; });
      setTimeout(function () {
        gs[1](function (m) { var n = Object.assign({}, m); n[it.id] = true; return n; });
        if (d === 'approve' && props.onApprove) props.onApprove(it.id, it);
        if (d === 'reject' && props.onReject) props.onReject(it.id, it);
      }, 420);
    }
    return h('section', { className: cx('pg-inbox', props.className), 'aria-label': props.title || 'Agent inbox' },
      h('div', { className: 'pg-inbox__head' },
        h('p', { className: 'pg-inbox__heading' }, h(Icons.Tray, { size: 20 }), props.title || 'Inbox'),
        h('span', { className: 'pg-tabs__count', 'aria-label': pending + ' waiting' }, pending),
        h('span', { className: 'pg-inbox__tip' }, 'Swipe right to approve, left to reject')),
      items.length ? h('ul', { className: 'pg-inbox__list' }, items.map(function (it) {
        return h(InboxCard, { key: it.id, item: it, leaving: leaving[it.id], onDecide: function (d) { decide(it, d); } });
      })) : h('div', { className: 'pg-inbox__empty', role: 'status' }, h(Icons.CheckCircle, { size: 24 }), h('p', { className: 'pg-inbox__empty-title' }, props.emptyLabel || 'All caught up'), h('p', { className: 'pg-inbox__empty-desc' }, props.emptyDescription || 'New requests from your agents will show up here.'))
    );
  }

  window.SimpleDS = { Button: Button, IconButton: IconButton, StatusPill: StatusPill, Input: Input, Textarea: Textarea, Dropdown: Dropdown, Chip: Chip, Tabs: Tabs, Checkbox: Checkbox, Radio: Radio, RadioGroup: RadioGroup, Switch: Switch, Banner: Banner, Alert: Banner, AlertMark: AlertMark, Toast: Toast, Toaster: Toaster, toast: toast, Tooltip: Tooltip, Skeleton: Skeleton, Spinner: Spinner, Modal: Modal, Card: Card, Avatar: Avatar, AvatarGroup: AvatarGroup, Table: Table, Pagination: Pagination, SidebarSection: SidebarSection, SidebarItem: SidebarItem, Breadcrumb: Breadcrumb, ThinkingState: ThinkingState, ToolCall: ToolCall, ApprovalRequest: ApprovalRequest, DraftMessage: DraftMessage, StreamingMessage: StreamingMessage, AgentRunTimeline: AgentRunTimeline, AgentHandoff: AgentHandoff, ContextMeter: ContextMeter, ModelPicker: ModelPicker, AgentInbox: AgentInbox, AgentBadge: AgentBadge, ThinkingMark: ThinkingMark, RollingNumber: RollingNumber, Icons: Icons };
  /* older name, kept so existing code keeps working */
  window.PlaygroundDS = window.SimpleDS;
})();
