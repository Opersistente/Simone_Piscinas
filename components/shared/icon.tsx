import type { ComponentProps } from "react";
import {
  Armchair,
  ArrowRight,
  ArrowUp,
  Award,
  BadgeCheck,
  Bath,
  Beaker,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Droplets,
  ExternalLink,
  FileText,
  Filter,
  FlaskConical,
  HardHat,
  HelpCircle,
  LifeBuoy,
  Mail,
  MapPin,
  MapPinned,
  Menu,
  MessageCircle,
  PackageCheck,
  PencilRuler,
  Phone,
  PhoneCall,
  Quote,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Star,
  Thermometer,
  Users,
  Waves,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Armchair,
  ArrowRight,
  ArrowUp,
  Award,
  BadgeCheck,
  Bath,
  Beaker,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Droplets,
  ExternalLink,
  FileText,
  Filter,
  FlaskConical,
  HardHat,
  HelpCircle,
  LifeBuoy,
  Mail,
  MapPin,
  MapPinned,
  Menu,
  MessageCircle,
  PackageCheck,
  PencilRuler,
  Phone,
  PhoneCall,
  Quote,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Star,
  Thermometer,
  Users,
  Waves,
  Wrench,
  X,
};

export function getIcon(name: string): LucideIcon {
  return icons[name] ?? HelpCircle;
}

interface IconProps extends ComponentProps<LucideIcon> {
  name: string;
}

export function Icon({ name, ...props }: IconProps) {
  const Component = getIcon(name);
  // getIcon only indexes into the static `icons` map above — it never
  // creates a new component, so this lookup is safe despite the lint rule.
  // eslint-disable-next-line react-hooks/static-components
  return <Component {...props} />;
}
