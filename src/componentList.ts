import { Sliders, Layout, Info } from 'lucide-react';

import AccordionControl from './components/AccordionControl';
import AlertNotification from './components/AlertNotification';
import AvatarComponent from './components/AvatarComponent';
import AvatarGroup from './components/AvatarGroup';
import BreadcrumbsControl from './components/BreadcrumbsControl';
import ButtonControl from './components/ButtonControl';
import CalendarPicker from './components/CalendarPicker';
import CardPanel from './components/CardPanel';
import CheckboxControl from './components/CheckboxControl';
import DropdownControl from './components/DropdownControl';
import FileUploader from './components/FileUploader';
import InputControl from './components/InputControl';
import LoaderSpinner from './components/LoaderSpinner';
import MilAccordionControl from './components/MilAccordionControl';
import MilAlertNotification from './components/MilAlertNotification';
import MilAvatarComponent from './components/MilAvatarComponent';
import MilAvatarGroup from './components/MilAvatarGroup';
import MilBreadcrumbsControl from './components/MilBreadcrumbsControl';
import MilButtonControl from './components/MilButtonControl';
import MilCalendarPicker from './components/MilCalendarPicker';
import MilCardPanel from './components/MilCardPanel';
import MilCheckboxControl from './components/MilCheckboxControl';
import MilDropdownControl from './components/MilDropdownControl';
import MilFileUploader from './components/MilFileUploader';
import MilInputControl from './components/MilInputControl';
import MilLoaderSpinner from './components/MilLoaderSpinner';
import MilModalDialog from './components/MilModalDialog';
import MilNotificationBell from './components/MilNotificationBell';
import MilPaginationControl from './components/MilPaginationControl';
import MilProgressBar from './components/MilProgressBar';
import MilRadioGroupControl from './components/MilRadioGroupControl';
import MilSearchBarControl from './components/MilSearchBarControl';
import MilSectionDivider from './components/MilSectionDivider';
import MilSegmentedControl from './components/MilSegmentedControl';
import MilSliderControl from './components/MilSliderControl';
import MilStatusBadge from './components/MilStatusBadge';
import MilStatusBoard from './components/MilStatusBoard';
import MilStepperControl from './components/MilStepperControl';
import MilSwitchToggle from './components/MilSwitchToggle';
import MilTableComponent from './components/MilTableComponent';
import MilTabControl from './components/MilTabControl';
import MilTagPill from './components/MilTagPill';
import MilToastWrapper from './components/MilToastWrapper';
import MilTooltip from './components/MilTooltip';
import MilTreeViewControl from './components/MilTreeViewControl';
import ModalDialog from './components/ModalDialog';
import NotificationBell from './components/NotificationBell';
import PaginationControl from './components/PaginationControl';
import ProgressBar from './components/ProgressBar';
import RadioGroupControl from './components/RadioGroupControl';
import SearchBarControl from './components/SearchBarControl';
import SectionDivider from './components/SectionDivider';
import SegmentedControl from './components/SegmentedControl';
import SliderControl from './components/SliderControl';
import StatusBadge from './components/StatusBadge';
import StatusBoard from './components/StatusBoard';
import StepperControl from './components/StepperControl';
import SwitchToggle from './components/SwitchToggle';
import TabControl from './components/TabControl';
import TableComponent from './components/TableComponent';
import TagPill from './components/TagPill';
import ToastWrapper from './components/ToastWrapper';
import Tooltip from './components/Tooltip';
import TreeViewControl from './components/TreeViewControl';

export const componentCategories = [
    {
        name: 'Forms & Controls',
        icon: Sliders,
        components: [
            { name: 'Button Control', key: 'Button', component: ButtonControl },
            { name: 'Button Control (Industrial)', key: 'MilButton', component: MilButtonControl },
            { name: 'Input Field', key: 'Input', component: InputControl },
            { name: 'Input Field (Industrial)', key: 'MilInput', component: MilInputControl },
            { name: 'Dropdown Menu', key: 'Dropdown', component: DropdownControl },
            { name: 'Dropdown Menu (Industrial)', key: 'MilDropdown', component: MilDropdownControl },
            { name: 'Switch Toggle', key: 'Switch', component: SwitchToggle },
            { name: 'Switch Toggle (Industrial)', key: 'MilSwitch', component: MilSwitchToggle },
            { name: 'Checkbox', key: 'Checkbox', component: CheckboxControl },
            { name: 'Checkbox (Industrial)', key: 'MilCheckbox', component: MilCheckboxControl },
            { name: 'Radio Group', key: 'RadioGroup', component: RadioGroupControl },
            { name: 'Radio Group (Industrial)', key: 'MilRadioGroup', component: MilRadioGroupControl },
            { name: 'Slider Control', key: 'Slider', component: SliderControl },
            { name: 'Slider Control (Industrial)', key: 'MilSlider', component: MilSliderControl },
            { name: 'File Uploader', key: 'FileUploader', component: FileUploader },
            { name: 'File Uploader (Industrial)', key: 'MilFileUploader', component: MilFileUploader },
            { name: 'Calendar Picker', key: 'Calendar', component: CalendarPicker },
            { name: 'Calendar Picker (Industrial)', key: 'MilCalendar', component: MilCalendarPicker },
        ]
    },
    {
        name: 'Layout & Navigation',
        icon: Layout,
        components: [
            { name: 'Card / Panel', key: 'Card', component: CardPanel },
            { name: 'Card / Panel (Industrial)', key: 'MilCard', component: MilCardPanel },
            { name: 'Tab Control', key: 'Tab', component: TabControl },
            { name: 'Tab Control (Industrial)', key: 'MilTab', component: MilTabControl },
            { name: 'Pagination', key: 'Pagination', component: PaginationControl },
            { name: 'Pagination (Industrial)', key: 'MilPagination', component: MilPaginationControl },
            { name: 'Breadcrumbs', key: 'Breadcrumbs', component: BreadcrumbsControl },
            { name: 'Breadcrumbs (Industrial)', key: 'MilBreadcrumbs', component: MilBreadcrumbsControl },
            { name: 'Segmented Control', key: 'Segmented', component: SegmentedControl },
            { name: 'Segmented Control (Industrial)', key: 'MilSegmented', component: MilSegmentedControl },
            { name: 'Accordion', key: 'Accordion', component: AccordionControl },
            { name: 'Accordion (Industrial)', key: 'MilAccordion', component: MilAccordionControl },
            { name: 'Stepper', key: 'Stepper', component: StepperControl },
            { name: 'Stepper (Industrial)', key: 'MilStepper', component: MilStepperControl },
            { name: 'Tree View', key: 'Tree', component: TreeViewControl },
            { name: 'Tree View (Industrial)', key: 'MilTree', component: MilTreeViewControl },
            { name: 'Search Bar', key: 'SearchBar', component: SearchBarControl },
            { name: 'Search Bar (Industrial)', key: 'MilSearchBar', component: MilSearchBarControl },
        ]
    },
    {
        name: 'Feedback & Utility',
        icon: Info,
        components: [
            { name: 'Progress Bar', key: 'Progress', component: ProgressBar },
            { name: 'Progress Bar (Industrial)', key: 'MilProgress', component: MilProgressBar },
            { name: 'Loader / Spinner', key: 'Loader', component: LoaderSpinner },
            { name: 'Loader / Spinner (Industrial)', key: 'MilLoader', component: MilLoaderSpinner },
            { name: 'Tooltip', key: 'Tooltip', component: Tooltip },
            { name: 'Tooltip (Industrial)', key: 'MilTooltip', component: MilTooltip },
            { name: 'Toast Notification', key: 'Toast', component: ToastWrapper },
            { name: 'Toast Notification (Industrial)', key: 'MilToast', component: MilToastWrapper },
            { name: 'Alert Notification', key: 'Alert', component: AlertNotification },
            { name: 'Alert Notification (Industrial)', key: 'MilAlert', component: MilAlertNotification },
            { name: 'Modal Dialog', key: 'Modal', component: ModalDialog },
            { name: 'Modal Dialog (Industrial)', key: 'MilModal', component: MilModalDialog },
            { name: 'Avatar', key: 'Avatar', component: AvatarComponent },
            { name: 'Avatar (Industrial)', key: 'MilAvatar', component: MilAvatarComponent },
            { name: 'Tag / Pill', key: 'Tag', component: TagPill },
            { name: 'Tag / Pill (Industrial)', key: 'MilTag', component: MilTagPill },
            { name: 'Status Badge', key: 'Badge', component: StatusBadge },
            { name: 'Status Badge (Industrial)', key: 'MilBadge', component: MilStatusBadge },
            { name: 'Section Divider', key: 'Divider', component: SectionDivider },
            { name: 'Section Divider (Industrial)', key: 'MilDivider', component: MilSectionDivider },
            { name: 'Data Table', key: 'Table', component: TableComponent },
            { name: 'Data Table (Industrial)', key: 'MilTable', component: MilTableComponent },
            { name: 'Status Board', key: 'StatusBoard', component: StatusBoard },
            { name: 'Status Board (Industrial)', key: 'MilStatusBoard', component: MilStatusBoard },
            { name: 'Notification Bell', key: 'NotificationBell', component: NotificationBell },
            { name: 'Notification Bell (Industrial)', key: 'MilNotificationBell', component: MilNotificationBell },
            { name: 'Avatar Group', key: 'AvatarGroup', component: AvatarGroup },
            { name: 'Avatar Group (Industrial)', key: 'MilAvatarGroup', component: MilAvatarGroup },
        ]
    }
];

export const componentListFlat = componentCategories.flatMap(cat => cat.components);
