import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { PlayerScores, TriplePlayerScores, GameMode } from '../types/score';
import { getPlayerColor, getLightColor } from '../utils/playerColors';
import { useTheme } from '../contexts/ThemeContext';

interface ScoresSummaryProps {
  gameMode: GameMode;
  playerNames: string[];
  playersScores: PlayerScores[];
  triplePlayersScores?: TriplePlayerScores[];
  currentPlayerIndex: number;
  displayedPlayerIndex: number;
  onPlayerPress: (playerIndex: number) => void;
}

const calculateTotal = (scores: PlayerScores): number => {
  const upperSectionTotal =
    (scores.as || 0) + (scores.deux || 0) + (scores.trois || 0) +
    (scores.quatre || 0) + (scores.cinq || 0) + (scores.six || 0);
  const bonus = upperSectionTotal >= 63 ? 35 : 0;
  const lowerSectionTotal =
    (scores.brelan || 0) + (scores.carre || 0) + (scores.full || 0) +
    (scores.petiteSuite || 0) + (scores.grandeSuite || 0) + (scores.yams || 0) + (scores.chance || 0);
  return upperSectionTotal + bonus + lowerSectionTotal;
};

const calculateTotalTriple = (t: TriplePlayerScores): number =>
  calculateTotal(t.libre) + calculateTotal(t.basEnHaut) + calculateTotal(t.hautEnBas);

export default function ScoresSummary({
  gameMode,
  playerNames,
  playersScores,
  triplePlayersScores,
  currentPlayerIndex,
  displayedPlayerIndex,
  onPlayerPress,
}: ScoresSummaryProps) {
  const { colors } = useTheme();
  const isTriple = gameMode === 'triple' && triplePlayersScores != null;
  const playersWithTotals = playerNames.map((name, index) => ({
    name,
    total: isTriple ? calculateTotalTriple(triplePlayersScores[index]) : calculateTotal(playersScores[index]),
    index,
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
      <Text style={[styles.title, { color: colors.textSecondary }]}>Scores en cours</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.scoresContainer}>
          {playersWithTotals.map((player) => {
            const isCurrentPlayer = player.index === currentPlayerIndex;
            const isDisplayed = player.index === displayedPlayerIndex;
            const playerColor = getPlayerColor(player.index);
            const lightColor = getLightColor(playerColor);

            return (
              <TouchableOpacity
                key={player.index}
                style={[
                  styles.scoreItem,
                  { backgroundColor: lightColor },
                  isCurrentPlayer && { ...styles.scoreItemActive, borderColor: playerColor },
                  isDisplayed && { ...styles.scoreItemDisplayed, borderColor: playerColor },
                ]}
                onPress={() => onPlayerPress(player.index)}
              >
                <Text
                  style={[
                    styles.playerName,
                    { color: playerColor },
                    isCurrentPlayer && styles.playerNameActive,
                    isDisplayed && styles.playerNameDisplayed,
                  ]}
                  numberOfLines={1}
                >
                  {player.name}
                </Text>
                <Text
                  style={[
                    styles.totalScore,
                    { color: playerColor },
                    isCurrentPlayer && styles.totalScoreActive,
                    isDisplayed && styles.totalScoreDisplayed,
                  ]}
                >
                  {player.total}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  scoresContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  scoreItem: {
    borderRadius: 8,
    padding: 12,
    minWidth: 100,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  scoreItemActive: {
    borderWidth: 3,
  },
  scoreItemDisplayed: {
    borderWidth: 3,
  },
  playerName: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
    textAlign: 'center',
  },
  playerNameActive: {
    fontWeight: 'bold',
  },
  totalScore: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalScoreActive: {
    // La couleur est déjà définie dynamiquement
  },
  playerNameDisplayed: {
    fontWeight: 'bold',
  },
  totalScoreDisplayed: {
    // La couleur est déjà définie dynamiquement
  },
});
