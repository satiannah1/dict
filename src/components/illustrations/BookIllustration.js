import React from 'react';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { colors } from '../../theme/colors';

export default function BookIllustration({ width = 220, height = 180 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 220 180">
      <Ellipse cx="110" cy="162" rx="72" ry="10" fill={colors.primary} opacity={0.12} />

      <G>
        <Path
          d="M38 48 C38 38, 52 32, 110 36 C168 32, 182 38, 182 48 L182 138 C182 148, 168 154, 110 150 C52 154, 38 148, 38 138 Z"
          fill={colors.illustrationSpine}
        />
        <Path
          d="M44 50 L108 54 L108 146 L44 142 Z"
          fill={colors.illustrationCream}
        />
        <Path
          d="M112 54 L176 50 L176 142 L112 146 Z"
          fill="#FFFDF9"
        />
        <Line x1="110" y1="54" x2="110" y2="146" stroke={colors.illustrationSpine} strokeWidth="2.5" />

        {[68, 82, 96, 110, 124].map((y) => (
          <Line
            key={`l-${y}`}
            x1="56"
            y1={y}
            x2="96"
            y2={y}
            stroke={colors.illustrationTan}
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity={0.55}
          />
        ))}
        {[68, 82, 96, 110, 124].map((y) => (
          <Line
            key={`r-${y}`}
            x1="124"
            y1={y}
            x2="164"
            y2={y}
            stroke={colors.illustrationTan}
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity={0.4}
          />
        ))}

        <Rect x="124" y="72" width="36" height="5" rx="2.5" fill={colors.secondary} opacity={0.7} />
        <Rect x="124" y="84" width="28" height="4" rx="2" fill={colors.accent} opacity={0.5} />
      </G>

      <G>
        <Circle cx="158" cy="58" r="22" fill="none" stroke={colors.illustrationBlue} strokeWidth="4" />
        <Line x1="174" y1="74" x2="188" y2="88" stroke={colors.illustrationBlue} strokeWidth="4" strokeLinecap="round" />
        <Circle cx="158" cy="58" r="14" fill={colors.primaryLight} opacity={0.6} />
      </G>

      <Circle cx="32" cy="36" r="6" fill={colors.accent} opacity={0.35} />
      <Circle cx="192" cy="124" r="8" fill={colors.illustrationBlue} opacity={0.2} />
      <Circle cx="24" cy="108" r="4" fill={colors.secondary} opacity={0.25} />
    </Svg>
  );
}
