import { Flag } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

import { Typography } from '@/shared/components/Typography';
import { SPRING } from '@/shared/theme/motion';

interface FinalRoundBadgeProps {
  title: string;
  hint: string;
}

/**
 * Плашка «решающий круг» для командных игр «до N очков»: цель уже достигнута,
 * остальные команды доигрывают круг (см. getRoundWinner в shared/helpers/teams).
 */
export const FinalRoundBadge: React.FC<FinalRoundBadgeProps> = ({ title, hint }) => (
  <motion.div
    initial={{ opacity: 0, y: -8, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ ...SPRING.pop, delay: 0.15 }}
    className="rounded-premium-lg border-premium-yellow/30 bg-premium-yellow/10 flex w-full max-w-[280px] flex-col items-center gap-1 border px-4 py-2.5 text-center"
  >
    <div className="flex items-center gap-1.5">
      <Flag className="text-premium-yellow h-3.5 w-3.5 shrink-0" />
      <Typography.Label size="sm" color="yellow">
        {title}
      </Typography.Label>
    </div>
    <Typography.Caption color="muted" align="center">
      {hint}
    </Typography.Caption>
  </motion.div>
);
