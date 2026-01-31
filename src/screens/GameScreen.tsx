import { useState, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import ScoreCard from '../components/ScoreCard';
import ScoreInputModal from '../components/ScoreInputModal';
import ScoresSummary from '../components/ScoresSummary';
import ConfirmationModal from '../components/ConfirmationModal';
import {
  PlayerScores,
  ScoreCategory,
  CATEGORY_LABELS,
} from '../types/score';
import { getPlayerColor, getLightColor } from '../utils/playerColors';
import { useTheme } from '../contexts/ThemeContext';

interface MoveEntry {
  playerIndex: number;
  category: ScoreCategory;
}

interface GameScreenProps {
  playerNames: string[];
  onBack: () => void;
}

export default function GameScreen({ playerNames, onBack }: GameScreenProps) {
  const { colors, toggleTheme, mode } = useTheme();
  const numberOfPlayers = playerNames.length;

  // Initialiser les scores pour chaque joueur
  const initialScores: PlayerScores = {
    as: null,
    deux: null,
    trois: null,
    quatre: null,
    cinq: null,
    six: null,
    brelan: null,
    carre: null,
    full: null,
    petiteSuite: null,
    grandeSuite: null,
    yams: null,
    chance: null,
  };

  const [playersScores, setPlayersScores] = useState<PlayerScores[]>(
    Array.from({ length: numberOfPlayers }, () => ({ ...initialScores }))
  );

  // Gestion du tour de jeu
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0); // 0 à numberOfPlayers-1
  const [displayedPlayerIndex, setDisplayedPlayerIndex] = useState(0); // Joueur actuellement affiché
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ScoreCategory | null>(null);
  const [selectedPlayerForDetails, setSelectedPlayerForDetails] = useState<number | null>(null); // Joueur sélectionné pour voir les détails
  const [confirmExitVisible, setConfirmExitVisible] = useState(false);
  const [moveHistory, setMoveHistory] = useState<MoveEntry[]>([]);
  const scrollViewRef = useRef<ScrollView>(null);
  const categoryPositionsRef = useRef<{ [key: string]: number }>({});

  // Vérifier si la partie est terminée (tous les joueurs ont rempli toutes leurs cases)
  const isGameFinished = playersScores.every((scores) =>
    Object.values(scores).every((value) => value !== null)
  );

  // Compter le nombre de cases remplies pour chaque joueur
  const getFilledCasesCount = (scores: PlayerScores): number => {
    return Object.values(scores).filter((value) => value !== null).length;
  };

  const handleScorePress = (playerIndex: number, category: ScoreCategory) => {
    // Vérifier que c'est le tour du joueur actif
    if (playerIndex !== currentPlayerIndex) {
      return;
    }

    // Vérifier que la case n'est pas déjà remplie
    if (playersScores[playerIndex][category] !== null) {
      return;
    }

    // Scroller vers la case sélectionnée
    const position = categoryPositionsRef.current[category];
    if (position !== undefined && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        y: position - 100, // Offset pour laisser de l'espace en haut
        animated: true,
      });
    }

    // Ouvrir la modal après un court délai pour laisser le scroll se faire
    setTimeout(() => {
      setSelectedCategory(category);
      setModalVisible(true);
    }, 300);
  };

  const handleCategoryLayout = (category: ScoreCategory, y: number) => {
    // y est la position relative au container ScoreCard
    // On doit ajouter la position du container dans le ScrollView
    categoryPositionsRef.current[category] = y;
  };

  const handleValidateScore = (score: number) => {
    if (selectedCategory === null) return;

    // Enregistrer le coup dans l'historique pour pouvoir annuler
    setMoveHistory((prev) => [...prev, { playerIndex: currentPlayerIndex, category: selectedCategory }]);

    // Mettre à jour le score du joueur actif
    setPlayersScores((prev) => {
      const newScores = [...prev];
      newScores[currentPlayerIndex] = {
        ...newScores[currentPlayerIndex],
        [selectedCategory]: score,
      };
      return newScores;
    });

    // Fermer la modal
    setModalVisible(false);
    setSelectedCategory(null);

    // Passer au joueur suivant
    const nextPlayerIndex = (currentPlayerIndex + 1) % numberOfPlayers;
    setCurrentPlayerIndex(nextPlayerIndex);
    setDisplayedPlayerIndex(nextPlayerIndex); // Afficher automatiquement le nouveau joueur actif
  };

  const handleUndo = () => {
    if (moveHistory.length === 0) return;

    const last = moveHistory[moveHistory.length - 1];
    setMoveHistory((prev) => prev.slice(0, -1));

    setModalVisible(false);
    setSelectedCategory(null);

    // Remettre la case à null
    setPlayersScores((prev) => {
      const newScores = prev.map((s) => ({ ...s }));
      newScores[last.playerIndex] = {
        ...newScores[last.playerIndex],
        [last.category]: null,
      };
      return newScores;
    });

    // Revenir au joueur dont on annule le coup et afficher sa carte
    setCurrentPlayerIndex(last.playerIndex);
    setDisplayedPlayerIndex(last.playerIndex);

    // Scroller vers la catégorie annulée (après re-render, ex. si undo depuis "Partie terminée")
    const position = categoryPositionsRef.current[last.category];
    if (position !== undefined) {
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({
          y: Math.max(0, position - 100),
          animated: true,
        });
      }, 150);
    }
  };

  const handlePlayerPress = (playerIndex: number) => {
    setDisplayedPlayerIndex(playerIndex);
  };

  // Fonction pour calculer le total d'un joueur
  const calculateTotal = (scores: PlayerScores): number => {
    const upperSectionTotal =
      (scores.as || 0) +
      (scores.deux || 0) +
      (scores.trois || 0) +
      (scores.quatre || 0) +
      (scores.cinq || 0) +
      (scores.six || 0);

    const bonus = upperSectionTotal >= 63 ? 35 : 0;
    const upperSectionWithBonus = upperSectionTotal + bonus;

    const lowerSectionTotal =
      (scores.brelan || 0) +
      (scores.carre || 0) +
      (scores.full || 0) +
      (scores.petiteSuite || 0) +
      (scores.grandeSuite || 0) +
      (scores.yams || 0) +
      (scores.chance || 0);

    return upperSectionWithBonus + lowerSectionTotal;
  };

  const handlePlayerDetailsPress = (playerIndex: number) => {
    setSelectedPlayerForDetails(playerIndex);
  };

  const handleCloseDetails = () => {
    setSelectedPlayerForDetails(null);
  };

  const handleCancelModal = () => {
    setModalVisible(false);
    setSelectedCategory(null);
  };

  const handleBackPress = () => {
    setConfirmExitVisible(true);
  };

  const handleConfirmExit = () => {
    setConfirmExitVisible(false);
    onBack();
  };

  const handleCancelExit = () => {
    setConfirmExitVisible(false);
  };

  const handleRestart = () => {
    // Réinitialiser tous les scores
    setPlayersScores(Array.from({ length: numberOfPlayers }, () => ({ ...initialScores })));
    // Réinitialiser le tour de jeu
    setCurrentPlayerIndex(0);
    setDisplayedPlayerIndex(0);
    // Réinitialiser l'historique
    setMoveHistory([]);
    // Réinitialiser la sélection de joueur pour les détails
    setSelectedPlayerForDetails(null);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {!isGameFinished && (
        <>
          <View style={[styles.currentPlayerIndicator, { backgroundColor: getLightColor(getPlayerColor(displayedPlayerIndex)) }]}>
            <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
              <Text style={[styles.backButtonText, { color: getPlayerColor(displayedPlayerIndex) }]}>←</Text>
            </TouchableOpacity>
            <View style={styles.currentPlayerInfo}>
              <Text style={[styles.currentPlayerText, { color: getPlayerColor(displayedPlayerIndex) }]}>
                {displayedPlayerIndex === currentPlayerIndex ? '🎲 ' : ''}
                {playerNames[displayedPlayerIndex]}
              </Text>
              <Text style={[styles.currentPlayerSubtext, { color: getPlayerColor(displayedPlayerIndex) }]}>
                {getFilledCasesCount(playersScores[displayedPlayerIndex])}/13 cases remplies
                {displayedPlayerIndex !== currentPlayerIndex && ' (Consultation)'}
              </Text>
            </View>
            <View style={styles.rightButtons}>
              <TouchableOpacity
                style={styles.themeToggle}
                onPress={toggleTheme}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Feather name={mode === 'dark' ? 'sun' : 'moon'} size={20} color={getPlayerColor(displayedPlayerIndex)} />
              </TouchableOpacity>
              {moveHistory.length > 0 ? (
                <TouchableOpacity
                  style={styles.undoButton}
                  onPress={handleUndo}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Feather name="rotate-ccw" size={24} color={getPlayerColor(displayedPlayerIndex)} />
                </TouchableOpacity>
              ) : (
                <View style={styles.placeholder} />
              )}
            </View>
          </View>

          <ScrollView
            ref={scrollViewRef}
            style={styles.content}
            contentContainerStyle={styles.contentContainer}
          >
            <ScoreCard
              playerName={playerNames[displayedPlayerIndex]}
              scores={playersScores[displayedPlayerIndex]}
              onScorePress={(category) => handleScorePress(displayedPlayerIndex, category)}
              onCategoryLayout={handleCategoryLayout}
              isActive={displayedPlayerIndex === currentPlayerIndex}
              currentCategory={null}
              playerColor={getPlayerColor(displayedPlayerIndex)}
            />
          </ScrollView>

          <ScoresSummary
            playerNames={playerNames}
            playersScores={playersScores}
            currentPlayerIndex={currentPlayerIndex}
            displayedPlayerIndex={displayedPlayerIndex}
            onPlayerPress={handlePlayerPress}
          />
        </>
      )}

      {isGameFinished && (
        <>
          <View style={styles.gameFinishedIndicator}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Text style={styles.backButtonText}>←</Text>
            </TouchableOpacity>
            <Text style={styles.gameFinishedText}>🎉 Partie terminée !</Text>
            <View style={styles.rightButtons}>
              <TouchableOpacity
                style={styles.themeToggle}
                onPress={toggleTheme}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Feather name={mode === 'dark' ? 'sun' : 'moon'} size={20} color="#fff" />
              </TouchableOpacity>
              {moveHistory.length > 0 ? (
                <TouchableOpacity
                  style={styles.undoButtonFinished}
                  onPress={handleUndo}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Feather name="rotate-ccw" size={24} color="#fff" />
                </TouchableOpacity>
              ) : (
                <View style={styles.placeholder} />
              )}
            </View>
          </View>

          {selectedPlayerForDetails === null ? (
            <ScrollView style={styles.content} contentContainerStyle={styles.resultsContainer}>
              <Text style={[styles.resultsTitle, { color: colors.text }]}>Classement final</Text>
              
              {playerNames
                .map((name, index) => ({
                  name,
                  total: calculateTotal(playersScores[index]),
                  index,
                }))
                .sort((a, b) => b.total - a.total)
                .map((player, rank) => (
                  <TouchableOpacity
                    key={player.index}
                    style={[
                      styles.playerResultCard,
                      { backgroundColor: colors.cardBackground, borderColor: 'transparent' },
                      rank === 0 && styles.playerResultCardFirst,
                    ]}
                    onPress={() => handlePlayerDetailsPress(player.index)}
                  >
                    <View style={[styles.rankBadge, { backgroundColor: colors.surface }]}>
                      <Text style={[styles.rankBadgeText, { color: colors.text }]}>
                        {rank === 0 ? '🥇' : rank === 1 ? '🥈' : rank === 2 ? '🥉' : `#${rank + 1}`}
                      </Text>
                    </View>
                    <View style={styles.playerResultInfo}>
                      <Text style={[styles.playerResultName, { color: colors.text }]}>{player.name}</Text>
                      <Text style={[styles.playerResultScore, { color: colors.textSecondary }]}>{player.total} points</Text>
                    </View>
                    <Text style={[styles.chevron, { color: colors.textTertiary }]}>›</Text>
                  </TouchableOpacity>
                ))}
              
              <TouchableOpacity
                style={[styles.restartButton, { backgroundColor: '#4A90E2' }]}
                onPress={handleRestart}
              >
                <Text style={styles.restartButtonText}>Recommencer</Text>
              </TouchableOpacity>
            </ScrollView>
          ) : (
            <>
              <View style={[styles.detailsHeader, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
                <TouchableOpacity
                  style={styles.backToResultsButton}
                  onPress={handleCloseDetails}
                >
                  <Text style={[styles.backToResultsText, { color: '#4A90E2' }]}>← Retour au classement</Text>
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
                <ScoreCard
                  playerName={playerNames[selectedPlayerForDetails]}
                  scores={playersScores[selectedPlayerForDetails]}
                  onScorePress={() => {}}
                  isActive={false}
                  currentCategory={null}
                  playerColor={getPlayerColor(selectedPlayerForDetails)}
                />
              </ScrollView>
            </>
          )}
        </>
      )}

      <ScoreInputModal
        visible={modalVisible}
        playerName={playerNames[currentPlayerIndex]}
        categoryLabel={selectedCategory ? CATEGORY_LABELS[selectedCategory] : ''}
        category={selectedCategory || undefined}
        onValidate={handleValidateScore}
        onCancel={handleCancelModal}
      />

      <ConfirmationModal
        visible={confirmExitVisible}
        title="Quitter la partie ?"
        message="Êtes-vous sûr de vouloir quitter la partie ? Votre progression sera perdue."
        confirmText="Quitter"
        cancelText="Annuler"
        onConfirm={handleConfirmExit}
        onCancel={handleCancelExit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    padding: 8,
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 20,
    fontWeight: '600',
  },
  placeholder: {
    width: 40,
  },
  rightButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  themeToggle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  undoButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  undoButtonFinished: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentPlayerIndicator: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  currentPlayerInfo: {
    flex: 1,
    alignItems: 'center',
  },
  currentPlayerText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  currentPlayerSubtext: {
    fontSize: 14,
    opacity: 0.9,
  },
  gameFinishedIndicator: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  gameFinishedText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
  },
  resultsContainer: {
    padding: 20,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  playerResultCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
    borderWidth: 2,
  },
  playerResultCardFirst: {
    borderColor: '#FFD700',
    backgroundColor: '#FFFEF0',
  },
  rankBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  rankBadgeText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  playerResultInfo: {
    flex: 1,
  },
  playerResultName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  playerResultScore: {
    fontSize: 16,
  },
  chevron: {
    fontSize: 24,
    fontWeight: '300',
  },
  detailsHeader: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  backToResultsButton: {
    padding: 8,
  },
  backToResultsText: {
    fontSize: 16,
    fontWeight: '600',
  },
  restartButton: {
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 5,
  },
  restartButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
