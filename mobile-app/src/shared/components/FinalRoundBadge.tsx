import { Flag } from 'lucide-react-native';
import { MotiView } from 'moti';
import React from 'react';
import { View } from 'react-native';

import { Typography } from '@/shared/components/Typography';
import { rgba } from '@/shared/theme/colors';

interface FinalRoundBadgeProps {
  title: string;
  hint: string;
}

/**
 * Плашка «решающий круг» для командных игр «до N очков»: цель уже достигнута,
 * победитель определится в конце круга (см. getRoundWinner в shared/helpers/teams).
 * Обычный View с полупрозрачным фоном — не GlassCard (блюр не вкладывать).
 */
export const FinalRoundBadge: React.FC<FinalRoundBadgeProps> = ({ title, hint }) => (
  <MotiView
    from={{ opacity: 0, translateY: -8, scale: 0.9 }}
    animate={{ opacity: 1, translateY: 0, scale: 1 }}
    transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 150 }}
    className="rounded-premium-lg border-premium-yellow/30 bg-premium-yellow/10 w-full max-w-[280px] items-center gap-1 border px-4 py-2.5"
  >
    <View className="flex-row items-center gap-1.5">
      <Flag size={14} color={rgba('yellow', 1)} />
      <Typography.Label size="sm" color="yellow">
        {title}
      </Typography.Label>
    </View>
    <Typography.Caption color="muted" align="center">
      {hint}
    </Typography.Caption>
  </MotiView>
);
