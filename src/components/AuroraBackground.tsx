import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { colors } from '../theme';

// Taches de couleur douces (dégradé radial) qui dérivent lentement : effet « aurore ».
function Blob({ id, color, size, x, y, duration }: {
  id: string;
  color: string;
  size: number;
  x: number;
  y: number;
  duration: number;
}) {
  const [t] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(t, { toValue: 1, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(t, { toValue: 0, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [t, duration]);

  const translateX = t.interpolate({ inputRange: [0, 1], outputRange: [-size * 0.15, size * 0.15] });
  const translateY = t.interpolate({ inputRange: [0, 1], outputRange: [size * 0.1, -size * 0.1] });
  const scale = t.interpolate({ inputRange: [0, 1], outputRange: [1, 1.15] });

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        transform: [{ translateX }, { translateY }, { scale }],
      }}
    >
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={0.75} />
            <Stop offset="0.5" stopColor={color} stopOpacity={0.3} />
            <Stop offset="1" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

export function AuroraBackground() {
  const { width, height } = useWindowDimensions();
  const s = Math.max(width, height);
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.bg, overflow: 'hidden' }]}>
      <Blob id="a" color={colors.aurora[0]} size={s * 0.8} x={width * 0.15} y={height * 0.12} duration={9000} />
      <Blob id="b" color={colors.aurora[1]} size={s * 0.75} x={width * 0.95} y={height * 0.4} duration={11000} />
      <Blob id="c" color={colors.aurora[2]} size={s * 0.7} x={width * 0.1} y={height * 0.78} duration={13000} />
      <Blob id="d" color={colors.aurora[3]} size={s * 0.6} x={width * 0.9} y={height * 0.98} duration={10000} />
    </View>
  );
}
