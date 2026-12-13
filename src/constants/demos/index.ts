import type { ComponentType } from "react"

import AlertVariants from "@/components/alert/demos/alert-variants"
import AvatarDefault from "@/components/avatar/demos/avatar-default"
import BadgeVariants from "@/components/badge/demos/badge-variants"
import ButtonSizes from "@/components/button/demos/button-sizes"
import ButtonStates from "@/components/button/demos/button-states"
import ButtonVariants from "@/components/button/demos/button-variants"
import CardDefault from "@/components/card/demos/card-default"
import CardInteractive from "@/components/card/demos/card-interactive"
import CheckboxDefault from "@/components/checkbox/demos/checkbox-default"
import CodeBlockDefault from "@/components/code-block/demos/code-block-default"
import DialogDefault from "@/components/dialog/demos/dialog-default"
import DialogDestructive from "@/components/dialog/demos/dialog-destructive"
import InputDefault from "@/components/input/demos/input-default"
import InputStates from "@/components/input/demos/input-states"
import LabelDefault from "@/components/label/demos/label-default"
import ScrollAreaHorizontal from "@/components/scroll-area/demos/scroll-area-horizontal"
import ScrollAreaVertical from "@/components/scroll-area/demos/scroll-area-vertical"
import SelectDefault from "@/components/select/demos/select-default"
import SkeletonDefault from "@/components/skeleton/demos/skeleton-default"
import SwitchDefault from "@/components/switch/demos/switch-default"
import TabsSegmented from "@/components/tabs/demos/tabs-segmented"
import TabsUnderline from "@/components/tabs/demos/tabs-underline"
import ToastDefault from "@/components/toast/demos/toast-default"
import TooltipDefault from "@/components/tooltip/demos/tooltip-default"

/** Demo folder name → demo component. */
export const DEMOS: Record<string, ComponentType> = {
  "alert-variants": AlertVariants,
  "avatar-default": AvatarDefault,
  "badge-variants": BadgeVariants,
  "button-sizes": ButtonSizes,
  "button-states": ButtonStates,
  "button-variants": ButtonVariants,
  "card-default": CardDefault,
  "card-interactive": CardInteractive,
  "checkbox-default": CheckboxDefault,
  "code-block-default": CodeBlockDefault,
  "dialog-default": DialogDefault,
  "dialog-destructive": DialogDestructive,
  "input-default": InputDefault,
  "input-states": InputStates,
  "label-default": LabelDefault,
  "scroll-area-horizontal": ScrollAreaHorizontal,
  "scroll-area-vertical": ScrollAreaVertical,
  "select-default": SelectDefault,
  "skeleton-default": SkeletonDefault,
  "switch-default": SwitchDefault,
  "tabs-segmented": TabsSegmented,
  "tabs-underline": TabsUnderline,
  "toast-default": ToastDefault,
  "tooltip-default": TooltipDefault,
}
