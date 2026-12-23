import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import DashboardScreen from './src/screens/DashboardScreen';
import WorkoutScreen from './src/screens/WorkoutScreen';
import { COLORS } from './src/theme/colors';
import useBackgroundAudioSession from './src/hooks/useBackgroundAudioSession';

// Two screens, one piece of state. Kept deliberately free of a navigation
// library (react-navigation etc.) since this is the entire app's flow —
// swap this for a stack navigator later if more screens are added.
export default function App() {
  useBackgroundAudioSession();

  const [workoutConfig, setWorkoutConfig] = useState(null);

  const handleStart = useCallback((config) => {
    setWorkoutConfig(config);
  }, []);

  const handleExit = useCallback(() => {
    setWorkoutConfig(null);
  }, []);

  return (
    <View style={styles.root}>
      {workoutConfig ? (
        <WorkoutScreen config={workoutConfig} onExit={handleExit} />
      ) : (
        <DashboardScreen onStart={handleStart} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});
