import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useTheme } from '../contexts/ThemeContext';

interface PlayerNamesScreenProps {
  numberOfPlayers: number;
  onStartGame: (playerNames: string[]) => void;
  onBack: () => void;
}

export default function PlayerNamesScreen({
  numberOfPlayers,
  onStartGame,
  onBack,
}: PlayerNamesScreenProps) {
  const { colors, toggleTheme, mode } = useTheme();
  const [playerNames, setPlayerNames] = useState<string[]>(
    Array.from({ length: numberOfPlayers }, (_, i) => `Joueur ${i + 1}`)
  );

  const handleNameChange = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const handleFocus = (index: number) => {
    const defaultName = `Joueur ${index + 1}`;
    if (playerNames[index] === defaultName) {
      const newNames = [...playerNames];
      newNames[index] = '';
      setPlayerNames(newNames);
    }
  };

  const handleStartGame = () => {
    // Vérifier que tous les noms ne sont pas vides
    const allNamesFilled = playerNames.every((name) => name.trim().length > 0);
    if (allNamesFilled) {
      onStartGame(playerNames);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={[styles.backButtonText, { color: '#4A90E2' }]}>← Retour</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Noms des joueurs</Text>
        <TouchableOpacity
          style={styles.themeToggle}
          onPress={toggleTheme}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Feather name={mode === 'dark' ? 'sun' : 'moon'} size={20} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={[styles.instruction, { color: colors.textSecondary }]}>
          Entrez les noms des {numberOfPlayers} joueurs
        </Text>

        {playerNames.map((name, index) => (
          <View key={index} style={styles.inputContainer}>
            <Text style={[styles.inputLabel, { color: colors.text }]}>Joueur {index + 1}</Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder, color: colors.text }]}
              placeholder={`Nom du joueur ${index + 1}`}
              placeholderTextColor={colors.textTertiary}
              value={name}
              onChangeText={(text) => handleNameChange(index, text)}
              onFocus={() => handleFocus(index)}
              autoCapitalize="words"
            />
          </View>
        ))}

        <TouchableOpacity style={styles.startButton} onPress={handleStartGame}>
          <Text style={styles.startButtonText}>Commencer la partie</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  themeToggle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  instruction: {
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
  },
  startButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
