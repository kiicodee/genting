import React from 'react'
import type { CardData } from '@/types'
import { PhysicalIDCard, type PhysicalIDCardProps } from './PhysicalIDCard'

export interface ICECardProps extends PhysicalIDCardProps {
  data?: Partial<CardData>
  compact?: boolean
  printMode?: boolean
  className?: string
}

export function ICECard({
  data = {},
  compact = false,
  printMode = false,
  className = '',
  ...props
}: ICECardProps) {
  return (
    <PhysicalIDCard
      data={data}
      printMode={printMode}
      showControls={!compact && !printMode}
      interactiveFlip={!printMode}
      className={`${compact ? 'max-w-[360px]' : 'max-w-[460px]'} ${className}`}
      {...props}
    />
  )
}

export { PhysicalIDCard }
