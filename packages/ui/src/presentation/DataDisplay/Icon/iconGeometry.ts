import ClockCircleOutlined from '@ant-design/icons-svg/es/asn/ClockCircleOutlined.js';
import CalendarOutlined from '@ant-design/icons-svg/es/asn/CalendarOutlined.js';
import LeftOutlined from '@ant-design/icons-svg/es/asn/LeftOutlined.js';
import RightOutlined from '@ant-design/icons-svg/es/asn/RightOutlined.js';
import EyeOutlined from '@ant-design/icons-svg/es/asn/EyeOutlined.js';
import EyeInvisibleOutlined from '@ant-design/icons-svg/es/asn/EyeInvisibleOutlined.js';
import SearchOutlined from '@ant-design/icons-svg/es/asn/SearchOutlined.js';
import FilterOutlined from '@ant-design/icons-svg/es/asn/FilterOutlined.js';
import CopyOutlined from '@ant-design/icons-svg/es/asn/CopyOutlined.js';
import CheckOutlined from '@ant-design/icons-svg/es/asn/CheckOutlined.js';
import CloseOutlined from '@ant-design/icons-svg/es/asn/CloseOutlined.js';
import DownOutlined from '@ant-design/icons-svg/es/asn/DownOutlined.js';
import MenuOutlined from '@ant-design/icons-svg/es/asn/MenuOutlined.js';
import EllipsisOutlined from '@ant-design/icons-svg/es/asn/EllipsisOutlined.js';
import InfoCircleOutlined from '@ant-design/icons-svg/es/asn/InfoCircleOutlined.js';
import CheckCircleOutlined from '@ant-design/icons-svg/es/asn/CheckCircleOutlined.js';
import WarningOutlined from '@ant-design/icons-svg/es/asn/WarningOutlined.js';
import CloseCircleOutlined from '@ant-design/icons-svg/es/asn/CloseCircleOutlined.js';
import BoldOutlined from '@ant-design/icons-svg/es/asn/BoldOutlined.js';
import ItalicOutlined from '@ant-design/icons-svg/es/asn/ItalicOutlined.js';
import StrikethroughOutlined from '@ant-design/icons-svg/es/asn/StrikethroughOutlined.js';
import FontSizeOutlined from '@ant-design/icons-svg/es/asn/FontSizeOutlined.js';
import DoubleRightOutlined from '@ant-design/icons-svg/es/asn/DoubleRightOutlined.js';
import UnorderedListOutlined from '@ant-design/icons-svg/es/asn/UnorderedListOutlined.js';
import OrderedListOutlined from '@ant-design/icons-svg/es/asn/OrderedListOutlined.js';
import CodeOutlined from '@ant-design/icons-svg/es/asn/CodeOutlined.js';
import FileTextOutlined from '@ant-design/icons-svg/es/asn/FileTextOutlined.js';
import LinkOutlined from '@ant-design/icons-svg/es/asn/LinkOutlined.js';
import PictureOutlined from '@ant-design/icons-svg/es/asn/PictureOutlined.js';
import TableOutlined from '@ant-design/icons-svg/es/asn/TableOutlined.js';
import UndoOutlined from '@ant-design/icons-svg/es/asn/UndoOutlined.js';
import RedoOutlined from '@ant-design/icons-svg/es/asn/RedoOutlined.js';
import LayoutOutlined from '@ant-design/icons-svg/es/asn/LayoutOutlined.js';
import type { IconName } from './iconNames.ts';
import type { IconDefinition } from '@ant-design/icons-svg/es/types.js';
function definition(value: IconDefinition | { default: IconDefinition }) {
  return 'default' in value ? value.default : value;
}
const icons = {
  clock: ClockCircleOutlined,
  calendar: CalendarOutlined,
  left: LeftOutlined,
  right: RightOutlined,
  eye: EyeOutlined,
  'eye-off': EyeInvisibleOutlined,
  search: SearchOutlined,
  filter: FilterOutlined,
  copy: CopyOutlined,
  check: CheckOutlined,
  close: CloseOutlined,
  down: DownOutlined,
  menu: MenuOutlined,
  ellipsis: EllipsisOutlined,
  'info-circle': InfoCircleOutlined,
  'check-circle': CheckCircleOutlined,
  warning: WarningOutlined,
  'close-circle': CloseCircleOutlined,
  bold: BoldOutlined,
  italic: ItalicOutlined,
  strikethrough: StrikethroughOutlined,
  heading: FontSizeOutlined,
  quote: DoubleRightOutlined,
  'unordered-list': UnorderedListOutlined,
  'ordered-list': OrderedListOutlined,
  code: CodeOutlined,
  'code-block': FileTextOutlined,
  link: LinkOutlined,
  image: PictureOutlined,
  table: TableOutlined,
  undo: UndoOutlined,
  redo: RedoOutlined,
  columns: LayoutOutlined,
} satisfies Record<IconName, unknown>;
export function iconGeometry(name: IconName) {
  const svg = definition(icons[name]).icon;
  if (typeof svg === 'function') throw new Error('Expected static icon');
  return {
    viewBox: String(svg.attrs.viewBox),
    paths: svg.children?.map((path) => String(path.attrs.d)) ?? [],
  };
}
