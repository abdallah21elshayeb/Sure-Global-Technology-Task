<template>
  <component
    :is="tag"
    :class="textClasses"
  >
    <slot>{{ text }}</slot>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
type TextType = HeadingLevel | 'p' | 'span' | 'label'
type TextSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
type TextWeight = 'light' | 'normal' | 'medium' | 'semibold' | 'bold'
type TextColor = 'default' | 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'gray' | 'white'

interface Props {
  as?: TextType
  text?: string
  size?: TextSize
  weight?: TextWeight
  color?: TextColor
  align?: 'left' | 'right' | 'center' | 'justify'
  truncate?: boolean
  uppercase?: boolean
  italic?: boolean
  underline?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  as: 'p',
  size: 'base',
  weight: 'normal',
  color: 'default',
  align: 'right',
  truncate: false,
  uppercase: false,
  italic: false,
  underline: false,
})

const tag = computed<TextType>(() => {
  // If 'as' is a heading level, use it; otherwise use 'p' or 'span'
  if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(props.as)) {
    return props.as as HeadingLevel
  }
  return props.as
})

const textClasses = computed(() => {
  const baseClasses: string[] = []
  
  // Size classes
  const sizeMap: Record<TextSize, string> = {
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    '2xl': 'text-2xl',
    '3xl': 'text-3xl',
    '4xl': 'text-4xl',
  }
  baseClasses.push(sizeMap[props.size])
  
  // Weight classes
  const weightMap: Record<TextWeight, string> = {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  }
  baseClasses.push(weightMap[props.weight])
  
  // Color classes
  const colorMap: Record<TextColor, string> = {
    default: 'text-gray-900',
    primary: 'text-primary-600',
    secondary: 'text-gray-600',
    success: 'text-success-600',
    danger: 'text-danger-600',
    warning: 'text-warning-600',
    gray: 'text-gray-500',
    white: 'text-white',
  }
  baseClasses.push(colorMap[props.color])
  
  // Alignment
  const alignMap = {
    left: 'text-left',
    right: 'text-right',
    center: 'text-center',
    justify: 'text-justify',
  }
  baseClasses.push(alignMap[props.align])
  
  // Text modifiers
  if (props.truncate) baseClasses.push('truncate')
  if (props.uppercase) baseClasses.push('uppercase')
  if (props.italic) baseClasses.push('italic')
  if (props.underline) baseClasses.push('underline')
  
  // Custom classes
  if (props.class) baseClasses.push(props.class)
  
  return baseClasses.join(' ')
})
</script>

