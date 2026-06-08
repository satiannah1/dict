import React from 'react';
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg';
import { colors } from '../../theme/colors';

export default function NotFoundIllustration({ width = 160, height = 140 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 160 140">
      <Circle cx="80" cy="70" r="52" fill={colors.errorBg} />
      <Path
        d="M52 108 C52 88, 64 72, 80 72 C96 72, 108 88, 108 108"
        fill="none"
        stroke={colors.illustrationTan}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Circle cx="68" cy="62" r="5" fill={colors.textSecondary} />
      <Circle cx="92" cy="62" r="5" fill={colors.textSecondary} />
      <Line x1="74" y1="82" x2="86" y2="82" stroke={colors.textMuted} strokeWidth="2.5" strokeLinecap="round" />
      <SvgText
        x="80"
        y="36"
        fontSize="22"
        fontWeight="bold"
        fill={colors.error}
        textAnchor="middle"
      >
        ?
      </SvgText>
    </Svg>
  );
}
