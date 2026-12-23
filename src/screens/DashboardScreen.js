import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { COLORS, INTENSITY_COLORS } from '../theme/colors';
import { INTENSITY_LEVELS, DEFAULT_INTENSITY_ID } from '../constants/intensityLevels';
import { MOVE_CATEGORIES, buildDefaultActiveCategories } from '../constants/moves';
import { getActiveMoves } from '../generator/fightGenerator';
import Stepper from '../components/Stepper';
import IntensityCard from '../components/IntensityCard';
import FilterChip from '../components/FilterChip';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export default function DashboardScreen({ onStart }) {
  const [rounds, setRounds] = useState(3);
  const [roundSeconds, setRoundSeconds] = useState(180); // 3:00
  const [restSeconds, setRestSeconds] = useState(60); // 1:00
  const [intensityId, setIntensityId] = useState(DEFAULT_INTENSITY_ID);
  const [activeCategories, setActiveCategories] = useState(buildDefaultActiveCategories);

  const selectedLevel = useMemo(
    () => INTENSITY_LEVELS.find((l) => l.id === intensityId),
    [intensityId]
  );
  const accent = INTENSITY_COLORS[intensityId] || COLORS.fightPrimary;

  const movePool = useMemo(() => getActiveMoves(MOVE_CATEGORIES, activeCategories), [activeCategories]);

  const toggleCategory = (id) => {
    setActiveCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const formatDuration = (totalSeconds) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleStart = () => {
    if (movePool.length === 0) {
      Alert.alert(
        'Pick a Training Focus',
        'Turn on at least one category below before starting a round.'
      );
      return;
    }
    onStart({
      rounds,
      roundSeconds,
      restSeconds,
      intensityLevel: selectedLevel,
      movePool,
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.eyebrow}>SHADOW BOXING & MARTIAL ARTS</Text>
        <Text style={styles.title}>Chaos Corner Training</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Round Settings</Text>
          <View style={styles.card}>
            <Stepper
              label="Rounds"
              value={rounds}
              onDecrement={() => setRounds((r) => clamp(r - 1, 1, 20))}
              onIncrement={() => setRounds((r) => clamp(r + 1, 1, 20))}
              accent={accent}
            />
            <Divider />
            <Stepper
              label="Round Length"
              value={roundSeconds}
              formatValue={formatDuration}
              onDecrement={() => setRoundSeconds((s) => clamp(s - 15, 15, 1800))}
              onIncrement={() => setRoundSeconds((s) => clamp(s + 15, 15, 1800))}
              accent={accent}
            />
            <Divider />
            <Stepper
              label="Rest Length"
              value={restSeconds}
              formatValue={formatDuration}
              onDecrement={() => setRestSeconds((s) => clamp(s - 15, 0, 600))}
              onIncrement={() => setRestSeconds((s) => clamp(s + 15, 0, 600))}
              accent={accent}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Intensity</Text>
          {INTENSITY_LEVELS.map((level) => (
            <IntensityCard
              key={level.id}
              level={level}
              selected={level.id === intensityId}
              onPress={() => setIntensityId(level.id)}
            />
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.filterHeaderRow}>
            <Text style={styles.sectionTitle}>Training Focus (Filters)</Text>
            <Text style={[styles.poolCount, movePool.length === 0 && { color: COLORS.danger }]}>
              {movePool.length} moves in pool
            </Text>
          </View>
          <View style={styles.chipGrid}>
            {MOVE_CATEGORIES.map((category) => (
              <FilterChip
                key={category.id}
                label={category.label}
                count={category.moves.length}
                active={!!activeCategories[category.id]}
                accent={accent}
                onPress={() => toggleCategory(category.id)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.startButton, { backgroundColor: accent }]}
          activeOpacity={0.85}
          onPress={handleStart}
        >
          <Text style={styles.startButtonText}>START WORKOUT</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  eyebrow: {
    color: COLORS.textFaint,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 34,
    fontWeight: '900',
    marginTop: 4,
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  filterHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  poolCount: {
    color: COLORS.textFaint,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 10,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 12,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  startButton: {
    borderRadius: 18,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startButtonText: {
    color: '#0B0E13',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
});
