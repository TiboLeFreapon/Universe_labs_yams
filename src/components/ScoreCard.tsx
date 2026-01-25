import { useRef, type MutableRefObject } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { PlayerScores, ScoreCategory } from '../types/score';
import { getLightColor } from '../utils/playerColors';

interface ScoreCardProps {
  playerName: string;
  scores: PlayerScores;
  onScorePress: (category: ScoreCategory) => void;
  onCategoryLayout?: (category: ScoreCategory, y: number) => void;
  isActive?: boolean;
  currentCategory: ScoreCategory | null;
  playerColor?: string;
}


interface ScoreRowProps {
  label: string;
  value: number | null;
  onPress: () => void;
  onLayout?: (y: number) => void;
  isActive?: boolean;
  isCurrentCategory?: boolean;
  containerYRef: MutableRefObject<number>;
  playerColor?: string;
}

function ScoreRow({ label, value, onPress, onLayout, isActive, isCurrentCategory, containerYRef, playerColor = '#4A90E2' }: ScoreRowProps) {
  const isFilled = value !== null;
  // Toutes les cases vides du joueur actif sont cliquables
  const isClickable = !isFilled && isActive;
  const lightColor = getLightColor(playerColor);

  return (
    <TouchableOpacity
      style={[
        styles.scoreRow,
        isFilled && styles.scoreRowFilled,
        isClickable && { ...styles.scoreRowActive, backgroundColor: lightColor, borderLeftColor: playerColor },
      ]}
      onPress={onPress}
      onLayout={(event) => {
        const { y } = event.nativeEvent.layout;
        // y est relatif au container, on ajoute la position du container pour obtenir la position absolue
        onLayout?.(containerYRef.current + y);
      }}
      disabled={!isClickable}
    >
      <Text style={styles.scoreLabel}>{label}</Text>
      <Text style={[styles.scoreValue, isFilled && { color: playerColor }]}>
        {value !== null ? value : '-'}
      </Text>
    </TouchableOpacity>
  );
}

export default function ScoreCard({
  playerName,
  scores,
  onScorePress,
  onCategoryLayout,
  isActive = false,
  currentCategory,
  playerColor = '#4A90E2',
}: ScoreCardProps) {
  const containerYRef = useRef<number>(0);
  const lightColor = getLightColor(playerColor);

  // Calcul des totaux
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

  const grandTotal = upperSectionWithBonus + lowerSectionTotal;

  return (
    <View
      style={[
        styles.container,
        isActive && { ...styles.containerActive, borderColor: playerColor, shadowColor: playerColor },
      ]}
      onLayout={(event) => {
        containerYRef.current = event.nativeEvent.layout.y;
      }}
    >
      {/* Section haute */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Section haute</Text>
        <ScoreRow
          label="As"
          value={scores.as}
          onPress={() => onScorePress('as')}
          onLayout={(y) => onCategoryLayout?.('as', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'as'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        <ScoreRow
          label="Deux"
          value={scores.deux}
          onPress={() => onScorePress('deux')}
          onLayout={(y) => onCategoryLayout?.('deux', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'deux'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        <ScoreRow
          label="Trois"
          value={scores.trois}
          onPress={() => onScorePress('trois')}
          onLayout={(y) => onCategoryLayout?.('trois', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'trois'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        <ScoreRow
          label="Quatre"
          value={scores.quatre}
          onPress={() => onScorePress('quatre')}
          onLayout={(y) => onCategoryLayout?.('quatre', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'quatre'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        <ScoreRow
          label="Cinq"
          value={scores.cinq}
          onPress={() => onScorePress('cinq')}
          onLayout={(y) => onCategoryLayout?.('cinq', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'cinq'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        <ScoreRow
          label="Six"
          value={scores.six}
          onPress={() => onScorePress('six')}
          onLayout={(y) => onCategoryLayout?.('six', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'six'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total section haute</Text>
          <Text style={styles.totalValue}>{upperSectionTotal}</Text>
        </View>
        
        {bonus > 0 && (
          <View style={[styles.bonusRow, { backgroundColor: lightColor }]}>
            <Text style={[styles.bonusLabel, { color: playerColor }]}>Bonus (+35)</Text>
            <Text style={[styles.bonusValue, { color: playerColor }]}>+{bonus}</Text>
          </View>
        )}
        
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total avec bonus</Text>
          <Text style={styles.totalValue}>{upperSectionWithBonus}</Text>
        </View>
      </View>

      {/* Section basse */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Section basse</Text>
        <ScoreRow
          label="Brelan"
          value={scores.brelan}
          onPress={() => onScorePress('brelan')}
          onLayout={(y) => onCategoryLayout?.('brelan', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'brelan'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        <ScoreRow
          label="Carré"
          value={scores.carre}
          onPress={() => onScorePress('carre')}
          onLayout={(y) => onCategoryLayout?.('carre', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'carre'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        <ScoreRow
          label="Full"
          value={scores.full}
          onPress={() => onScorePress('full')}
          onLayout={(y) => onCategoryLayout?.('full', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'full'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        <ScoreRow
          label="Petite suite"
          value={scores.petiteSuite}
          onPress={() => onScorePress('petiteSuite')}
          onLayout={(y) => onCategoryLayout?.('petiteSuite', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'petiteSuite'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        <ScoreRow
          label="Grande suite"
          value={scores.grandeSuite}
          onPress={() => onScorePress('grandeSuite')}
          onLayout={(y) => onCategoryLayout?.('grandeSuite', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'grandeSuite'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        <ScoreRow
          label="Yams"
          value={scores.yams}
          onPress={() => onScorePress('yams')}
          onLayout={(y) => onCategoryLayout?.('yams', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'yams'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        <ScoreRow
          label="Chance"
          value={scores.chance}
          onPress={() => onScorePress('chance')}
          onLayout={(y) => onCategoryLayout?.('chance', y)}
          isActive={isActive}
          isCurrentCategory={currentCategory === 'chance'}
          containerYRef={containerYRef}
          playerColor={playerColor}
        />
        
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total section basse</Text>
          <Text style={styles.totalValue}>{lowerSectionTotal}</Text>
        </View>
      </View>

      {/* Grand total */}
      <View style={[styles.grandTotalRow, { backgroundColor: lightColor }]}>
        <Text style={[styles.grandTotalLabel, { color: playerColor }]}>TOTAL</Text>
        <Text style={[styles.grandTotalValue, { color: playerColor }]}>{grandTotal}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  containerActive: {
    borderWidth: 2,
    shadowOpacity: 0.3,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 10,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  scoreRowFilled: {
    backgroundColor: '#f9f9f9',
    opacity: 0.7,
  },
  scoreRowActive: {
    borderLeftWidth: 4,
  },
  scoreLabel: {
    fontSize: 16,
    color: '#333',
  },
  scoreValue: {
    fontSize: 16,
    color: '#999',
    fontWeight: '600',
    minWidth: 40,
    textAlign: 'right',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginTop: 5,
    borderTopWidth: 2,
    borderTopColor: '#e0e0e0',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  bonusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginTop: 5,
  },
  bonusLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  bonusValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  grandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginTop: 10,
    borderRadius: 8,
  },
  grandTotalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  grandTotalValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
