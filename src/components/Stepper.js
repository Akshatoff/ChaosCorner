import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

/**
 * A big, thumb-friendly +/- stepper.
 * `value` is displayed via `formatValue` so callers can show "3" (rounds)
 * or "03:00" (durations) from the same component.
 */
export default function Stepper({
  label,
  value,
  onIncrement,
  onDecrement,
  formatValue = (v) => String(v),
  accent = COLORS.fightSecondary,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.button, { borderColor: accent }]}
          onPress={onDecrement}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Text style={[styles.buttonText, { color: accent }]}>−</Text>
        </TouchableOpacity>
        <Text style={styles.value}>{formatValue(value)}</Text>
        <TouchableOpacity
          style={[styles.button, { borderColor: accent }]}
          onPress={onIncrement}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Text style={[styles.buttonText, { color: accent }]}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  label: {
    color: COLORS.textMuted,
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 24,
  },
  value: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '700',
    minWidth: 74,
    textAlign: 'center',
  },
});
