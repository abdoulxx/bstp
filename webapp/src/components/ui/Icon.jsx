import {
  Buildings, UsersThree, Handshake, ChartPieSlice, Tray, CheckCircle, MapTrifold, Clock, Money,
  ChartLineUp, Warning, FileText, CreditCard, MagnifyingGlass, Bell, SquaresFour, PencilSimpleLine,
  UploadSimple, CreditCard as CreditCardBold, ClipboardText, UsersThree as UsersThreeBold, ShieldCheck,
  SignOut, X, LockSimple, CaretRight, CalendarCheck, User, FilePdf, CircleNotch, MapPin, GearSix,
  ClockCounterClockwise,
} from '@phosphor-icons/react'

const REGISTRY = {
  Buildings, UsersThree, Handshake, ChartPieSlice, Tray, CheckCircle, MapTrifold, Clock, Money,
  ChartLineUp, Warning, FileText, CreditCard, MagnifyingGlass, Bell, SquaresFour, PencilSimpleLine,
  UploadSimple, ClipboardText, ShieldCheck, SignOut, X, LockSimple, CaretRight, CalendarCheck, User,
  FilePdf, CircleNotch, MapPin, GearSix, ClockCounterClockwise,
}

export default function Icon({ name, size = 20, weight = 'bold', color, className }) {
  const Cmp = REGISTRY[name] || SquaresFour
  return <Cmp size={size} weight={weight} color={color} className={className} />
}
