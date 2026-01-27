import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useTheme } from '../contexts/ThemeContext';

interface PlayerSelectionScreenProps {
  onStartGame: (numberOfPlayers: number) => void;
}

export default function PlayerSelectionScreen({ onStartGame }: PlayerSelectionScreenProps) {
  const { colors, toggleTheme, mode } = useTheme();
  const playerOptions = [2, 3, 4, 5, 6];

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
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Sélectionnez le nombre de joueurs</Text>
      
      <View style={styles.buttonContainer}>
        {playerOptions.map((num) => (
          <TouchableOpacity
            key={num}
            style={styles.button}
            onPress={() => onStartGame(num)}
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
    marginBottom: 40,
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
