import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, INTENSITY_COLORS } from '../theme/colors';

export default function IntensityCard({ level, selected, onPress }) {
  const accent = INTENSITY_COLORS[level.id] || COLORS.fightPrimary;
  const [minDelay, maxDelay] = level.delayRange;
  const [minLen, maxLen] = level.comboLength;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.card,
        { borderColor: selected ? accent : COLORS.border },
        selected && { backgroundColor: `${accent}14` },
      ]}
    >
      <View style={styles.headerRow}>
        <View style={[styles.dot, { backgroundColor: accent }]} />
        <Text style={styles.label}>{level.label}</Text>
        {selected && (
          <View style={[styles.selectedPill, { backgroundColor: accent }]}>
            <Text style={styles.selectedPillText}>SELECTED</Text>
          </View>
        )}
      </View>
      <Text style={styles.tagline}>{level.tagline}</Text>
      <View style={styles.statsRow}>
        <Stat label="WPM" value={`${level.wpm}`} accent={accent} />
        <Stat label="Delay" value={`${minDelay}\u2013${maxDelay}s`} accent={accent} />
        <Stat label="Combo" value={`${minLen}\u2013${maxLen} moves`} accent={accent} />
      </View>
    </TouchableOpacity>
  );
}

function Stat({ label, value, accent }) {
  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, { color: accent }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 2,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    backgroundColor: COLORS.surface,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  label: {
    color: COLORS.textPrimary,
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: 0.5,
    flex: 1,
  },
  selectedPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  selectedPillText: {
    color: '#0B0E13',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  tagline: {
    color: COLORS.textMuted,
    fontSize: 13,
    marginTop: 4,
    marginLeft: 20,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 14,
    marginLeft: 20,
  },
  stat: {
    marginRight: 22,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.textFaint,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 2,
  },
});
