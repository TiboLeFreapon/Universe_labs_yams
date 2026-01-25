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

interface MoveEntry {
  playerIndex: number;
  category: ScoreCategory;
}

interface GameScreenProps {
  playerNames: string[];
  onBack: () => void;
}

export default function GameScreen({ playerNames, onBack }: GameScreenProps) {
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

  return (
    <View style={styles.container}>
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
            {moveHistory.length > 0 ? (
              <TouchableOpacity
                style={[
                  styles.undoButton,
                  {
                    backgroundColor: getLightColor(getPlayerColor(displayedPlayerIndex)),
                    borderColor: getPlayerColor(displayedPlayerIndex),
                  },
                ]}
                onPress={handleUndo}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Feather name="rotate-ccw" size={22} color={getPlayerColor(displayedPlayerIndex)} />
              </TouchableOpacity>
            ) : (
              <View style={styles.placeholder} />
            )}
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
            {moveHistory.length > 0 ? (
              <TouchableOpacity
                style={styles.undoButtonFinished}
                onPress={handleUndo}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Feather name="rotate-ccw" size={22} color="#fff" />
              </TouchableOpacity>
            ) : (
              <View style={styles.placeholder} />
            )}
          </View>

          {selectedPlayerForDetails === null ? (
            <ScrollView style={styles.content} contentContainerStyle={styles.resultsContainer}>
              <Text style={styles.resultsTitle}>Classement final</Text>
              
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
                      rank === 0 && styles.playerResultCardFirst,
                    ]}
                    onPress={() => handlePlayerDetailsPress(player.index)}
                  >
                    <View style={styles.rankBadge}>
                      <Text style={styles.rankBadgeText}>
                        {rank === 0 ? '🥇' : rank === 1 ? '🥈' : rank === 2 ? '🥉' : `#${rank + 1}`}
                      </Text>
                    </View>
                    <View style={styles.playerResultInfo}>
                      <Text style={styles.playerResultName}>{player.name}</Text>
                      <Text style={styles.playerResultScore}>{player.total} points</Text>
                    </View>
                    <Text style={styles.chevron}>›</Text>
                  </TouchableOpacity>
                ))}
            </ScrollView>
          ) : (
            <>
              <View style={styles.detailsHeader}>
                <TouchableOpacity
                  style={styles.backToResultsButton}
                  onPress={handleCloseDetails}
                >
                  <Text style={styles.backToResultsText}>← Retour au classement</Text>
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
    backgroundColor: '#f5f5f5',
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
  undoButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  undoButtonFinished: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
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
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
  },
  playerResultCard: {
    backgroundColor: '#fff',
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
    borderColor: 'transparent',
  },
  playerResultCardFirst: {
    borderColor: '#FFD700',
    backgroundColor: '#FFFEF0',
  },
  rankBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  rankBadgeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  playerResultInfo: {
    flex: 1,
  },
  playerResultName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  playerResultScore: {
    fontSize: 16,
    color: '#666',
  },
  chevron: {
    fontSize: 24,
    color: '#999',
    fontWeight: '300',
  },
  detailsHeader: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backToResultsButton: {
    padding: 8,
  },
  backToResultsText: {
    fontSize: 16,
    color: '#4A90E2',
    fontWeight: '600',
  },
});
