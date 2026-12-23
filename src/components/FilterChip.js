import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export default function FilterChip({ label, count, active, onPress, accent = COLORS.fightSecondary }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.chip,
        { borderColor: active ? accent : COLORS.border },
        active && { backgroundColor: `${accent}1F` },
      ]}
    >
      <Text style={[styles.label, active && { color: accent }]}>{label}</Text>
      <Text style={styles.count}>{count} moves</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    width: '48%',
    borderWidth: 2,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: COLORS.surface,
  },
  label: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  count: {
    color: COLORS.textFaint,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginTop: 4,
    textTransform: 'uppercase',
  },
});
