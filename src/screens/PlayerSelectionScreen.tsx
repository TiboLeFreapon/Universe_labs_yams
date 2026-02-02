import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useTheme } from '../contexts/ThemeContext';
import { GameMode } from '../types/score';

interface PlayerSelectionScreenProps {
  onStartGame: (mode: GameMode, numberOfPlayers: number) => void;
}

export default function PlayerSelectionScreen({ onStartGame }: PlayerSelectionScreenProps) {
  const { colors, toggleTheme, mode } = useTheme();
  const [selectedMode, setSelectedMode] = useState<GameMode>('classic');
  const playerOptions = [2, 3, 4, 5, 6];

  const handlePlayerCountSelect = (num: number) => {
    onStartGame(selectedMode, num);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View style={styles.placeholder} />
        <Text style={[styles.title, { color: colors.text }]}>Compteur de Yams</Text>
        <TouchableOpacity
          style={styles.themeToggle}
          onPress={toggleTheme}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Feather name={mode === 'dark' ? 'sun' : 'moon'} size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Choisissez le mode de jeu</Text>
      <View style={styles.modeButtonContainer}>
        <TouchableOpacity
          style={[
            styles.modeButton,
            { backgroundColor: colors.surface, borderColor: selectedMode === 'classic' ? '#4A90E2' : colors.border },
            selectedMode === 'classic' && styles.modeButtonSelected,
          ]}
          onPress={() => setSelectedMode('classic')}
        >
          <Text style={[styles.modeButtonText, { color: colors.text }]}>Yams classique</Text>
          <Text style={[styles.modeButtonSubtext, { color: colors.textSecondary }]}>Une grille, 13 cases</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.modeButton,
            { backgroundColor: colors.surface, borderColor: selectedMode === 'triple' ? '#4A90E2' : colors.border },
            selectedMode === 'triple' && styles.modeButtonSelected,
          ]}
          onPress={() => setSelectedMode('triple')}
        >
          <Text style={[styles.modeButtonText, { color: colors.text }]}>Triple Yams</Text>
          <Text style={[styles.modeButtonSubtext, { color: colors.textSecondary }]}>3 colonnes : Libre, Bas→Haut, Haut→Bas</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.subtitle, styles.subtitlePlayers, { color: colors.textSecondary }]}>Sélectionnez le nombre de joueurs</Text>
      <View style={styles.buttonContainer}>
        {playerOptions.map((num) => (
          <TouchableOpacity
            key={num}
            style={styles.button}
            onPress={() => handlePlayerCountSelect(num)}
          >
            <Text style={styles.buttonText}>{num} joueur{num > 1 ? 's' : ''}</Text>
          </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  placeholder: {
    width: 40,
  },
  themeToggle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitlePlayers: {
    marginTop: 24,
  },
  modeButtonContainer: {
    width: '100%',
    maxWidth: 320,
    gap: 16,
  },
  modeButton: {
    borderWidth: 2,
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  modeButtonSelected: {
    borderWidth: 3,
  },
  modeButtonText: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  modeButtonSubtext: {
    fontSize: 14,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
    gap: 15,
  },
  button: {
    backgroundColor: '#4A90E2',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
