import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, SafeAreaView } from 'react-native';
// Import du contexte de thème
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import { GameMode } from './src/types/score';
import PlayerSelectionScreen from './src/screens/PlayerSelectionScreen';
import PlayerNamesScreen from './src/screens/PlayerNamesScreen';
import GameScreen from './src/screens/GameScreen';

type Screen = 'selection' | 'names' | 'game';

function AppContent() {
  const { colors, mode } = useTheme();
  const [currentScreen, setCurrentScreen] = useState<Screen>('selection');
  const [gameMode, setGameMode] = useState<GameMode>('classic');
  const [numberOfPlayers, setNumberOfPlayers] = useState<number>(0);
  const [playerNames, setPlayerNames] = useState<string[]>([]);

  const handleStartSelection = (mode: GameMode, players: number) => {
    setGameMode(mode);
    setNumberOfPlayers(players);
    setCurrentScreen('names');
  };

  const handleNamesConfirmed = (names: string[]) => {
    setPlayerNames(names);
    setCurrentScreen('game');
  };

  const handleBackToSelection = () => {
    setCurrentScreen('selection');
    setGameMode('classic');
    setNumberOfPlayers(0);
    setPlayerNames([]);
  };

  const handleBackToNames = () => {
    setCurrentScreen('names');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      {currentScreen === 'selection' && (
        <PlayerSelectionScreen onStartGame={handleStartSelection} />
      )}
      {currentScreen === 'names' && (
        <PlayerNamesScreen
          numberOfPlayers={numberOfPlayers}
          onStartGame={handleNamesConfirmed}
          onBack={handleBackToSelection}
        />
      )}
      {currentScreen === 'game' && (
        <GameScreen gameMode={gameMode} playerNames={playerNames} onBack={handleBackToNames} />
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
