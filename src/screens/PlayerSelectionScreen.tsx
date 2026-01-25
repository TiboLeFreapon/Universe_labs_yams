import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

interface PlayerSelectionScreenProps {
  onStartGame: (numberOfPlayers: number) => void;
}

export default function PlayerSelectionScreen({ onStartGame }: PlayerSelectionScreenProps) {
  const playerOptions = [2, 3, 4, 5, 6];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Compteur de Yams</Text>
      <Text style={styles.subtitle}>Sélectionnez le nombre de joueurs</Text>
      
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
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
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
