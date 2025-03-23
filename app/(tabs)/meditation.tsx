import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function MeditationScreen() {
  const theme = useTheme();
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(600); // 10 minutes in seconds
  const [selectedTime, setSelectedTime] = useState(600);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning, time]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(selectedTime);
  };

  const timeOptions = [
    { label: '5 min', value: 300 },
    { label: '10 min', value: 600 },
    { label: '15 min', value: 900 },
    { label: '20 min', value: 1200 },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.onBackground }]}>
        Meditation Timer
      </Text>
      
      <View style={styles.timerContainer}>
        <Text style={[styles.timer, { color: theme.colors.primary }]}>
          {formatTime(time)}
        </Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: theme.colors.primary }]}
          onPress={() => setIsRunning(!isRunning)}
        >
          <MaterialCommunityIcons
            name={isRunning ? 'pause' : 'play'}
            size={32}
            color={theme.colors.background}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: theme.colors.error }]}
          onPress={handleReset}
        >
          <MaterialCommunityIcons
            name="restart"
            size={32}
            color={theme.colors.background}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.timeOptions}>
        {timeOptions.map((option) => (
          <Button
            key={option.value}
            mode={selectedTime === option.value ? 'contained' : 'outlined'}
            onPress={() => {
              setSelectedTime(option.value);
              setTime(option.value);
              setIsRunning(false);
            }}
            style={styles.timeButton}
          >
            {option.label}
          </Button>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  timerContainer: {
    marginVertical: 40,
  },
  timer: {
    fontSize: 72,
    fontWeight: '300',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
    gap: 20,
  },
  controlButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginTop: 20,
  },
  timeButton: {
    minWidth: 80,
  },
}); 