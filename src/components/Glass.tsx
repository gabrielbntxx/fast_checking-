import { BlurTargetView, BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { ComponentRef, createContext, ReactNode, RefObject, useContext, useRef } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radius } from '../theme';

// Sur Android, le flou d'expo-blur doit connaître la vue à flouter (BlurTargetView).
// GlassRoot enveloppe le fond, GlassCard floute ce fond.
const BlurTargetContext = createContext<RefObject<ComponentRef<typeof View> | null> | null>(null);

export function GlassRoot({ background, children }: { background: ReactNode; children: ReactNode }) {
  const targetRef = useRef<ComponentRef<typeof View>>(null);
  return (
    <BlurTargetContext.Provider value={targetRef}>
      <View style={StyleSheet.absoluteFill}>
        <BlurTargetView ref={targetRef} style={StyleSheet.absoluteFill}>
          {background}
        </BlurTargetView>
      </View>
      {children}
    </BlurTargetContext.Provider>
  );
}

type GlassCardProps = {
  children: ReactNode;
  /** Couleur de teinte du verre (ex. teinte du verdict). */
  tint?: string;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
};

export function GlassCard({ children, tint, style, intensity = 40 }: GlassCardProps) {
  const target = useContext(BlurTargetContext);
  return (
    <View style={[styles.shadow, style]}>
      <BlurView
        intensity={intensity}
        tint="dark"
        blurMethod="dimezisBlurViewSdk31Plus"
        blurTarget={target ?? undefined}
        style={styles.blur}
      >
        <View style={[StyleSheet.absoluteFill, { backgroundColor: tint ?? colors.glassFill }]} />
        {/* Reflet en haut du verre */}
        <LinearGradient
          colors={[colors.glassHighlight, 'rgba(255,255,255,0)']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 0.45 }}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
        <View style={styles.content}>{children}</View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    borderRadius: radius.card,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  blur: {
    borderRadius: radius.card,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: colors.glassBorder,
  },
  content: {
    padding: 20,
    gap: 10,
  },
});
