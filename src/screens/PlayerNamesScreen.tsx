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
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Noms des joueurs</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={styles.instruction}>
          Entrez les noms des {numberOfPlayers} joueurs
        </Text>

        {playerNames.map((name, index) => (
          <View key={index} style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Joueur {index + 1}</Text>
            <TextInput
              style={styles.input}
              placeholder={`Nom du joueur ${index + 1}`}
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
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#4A90E2',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholder: {
    width: 80,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  instruction: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#333',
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
