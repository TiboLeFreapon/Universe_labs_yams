import { useRef, type MutableRefObject } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import {
  PlayerScores,
  ScoreCategory,
  TriplePlayerScores,
  TripleColumnType,
  ROUNDS_ORDER,
  CATEGORY_LABELS,
  TRIPLE_COLUMN_LABELS,
  getNextFillableBasEnHaut,
  getNextFillableHautEnBas,
} from '../types/score';
import { getLightColor } from '../utils/playerColors';
import { useTheme } from '../contexts/ThemeContext';

interface TripleScoreCardProps {
  playerName: string;
  scores: TriplePlayerScores;
  onScorePress: (column: TripleColumnType, category: ScoreCategory) => void;
  onCategoryLayout?: (column: TripleColumnType, category: ScoreCategory, y: number) => void;
  isActive?: boolean;
  currentColumn: TripleColumnType | null;
  currentCategory: ScoreCategory | null;
  playerColor?: string;
}

function calculateColumnTotal(scores: PlayerScores): number {
  const upper =
    (scores.as || 0) + (scores.deux || 0) + (scores.trois || 0) +
    (scores.quatre || 0) + (scores.cinq || 0) + (scores.six || 0);
  const bonus = upper >= 63 ? 35 : 0;
  const lower =
    (scores.brelan || 0) + (scores.carre || 0) + (scores.full || 0) +
    (scores.petiteSuite || 0) + (scores.grandeSuite || 0) + (scores.yams || 0) + (scores.chance || 0);
  return upper + bonus + lower;
}

interface TripleCellProps {
  value: number | null;
  onPress: () => void;
  isClickable: boolean;
  playerColor: string;
  isCurrentCategory?: boolean;
}

function TripleCell({ value, onPress, isClickable, playerColor, isCurrentCategory }: TripleCellProps) {
  const { colors } = useTheme();
  const isFilled = value !== null;
  const lightColor = getLightColor(playerColor);

  return (
    <TouchableOpacity
      style={[
        styles.cell,
        { borderLeftColor: colors.borderLight },
        isFilled && { backgroundColor: colors.cardFilled },
        isClickable && { backgroundColor: lightColor, borderLeftColor: playerColor, borderLeftWidth: 3 },
      ]}
      onPress={onPress}
      disabled={!isClickable}
    >
      <Text
        style={[
          styles.cellText,
          { color: colors.textTertiary },
          isFilled && { color: playerColor, fontWeight: '600' },
        ]}
      >
        {value !== null ? value : '-'}
      </Text>
    </TouchableOpacity>
  );
}

export default function TripleScoreCard({
  playerName,
  scores,
  onScorePress,
  onCategoryLayout,
  isActive = false,
  currentColumn,
  currentCategory,
  playerColor = '#4A90E2',
}: TripleScoreCardProps) {
  const { colors } = useTheme();
  const containerYRef = useRef<number>(0);
  const lightColor = getLightColor(playerColor);

  const nextBasEnHaut = getNextFillableBasEnHaut(scores.basEnHaut);
  const nextHautEnBas = getNextFillableHautEnBas(scores.hautEnBas);

  const isClickableLibre = (cat: ScoreCategory) => isActive && scores.libre[cat] === null;
  const isClickableBasEnHaut = (cat: ScoreCategory) => isActive && nextBasEnHaut === cat;
  const isClickableHautEnBas = (cat: ScoreCategory) => isActive && nextHautEnBas === cat;

  const totalLibre = calculateColumnTotal(scores.libre);
  const totalBasEnHaut = calculateColumnTotal(scores.basEnHaut);
  const totalHautEnBas = calculateColumnTotal(scores.hautEnBas);
  const grandTotal = totalLibre + totalBasEnHaut + totalHautEnBas;

  const renderRow = (category: ScoreCategory, onLayout?: (y: number) => void) => (
    <View
      key={category}
      style={[styles.row, { borderBottomColor: colors.borderLight }]}
      onLayout={
        onLayout
          ? (e) => {
              const y = containerYRef.current + e.nativeEvent.layout.y;
              onCategoryLayout?.('libre', category, y);
            }
          : undefined
      }
    >
      <View style={styles.labelCell}>
        <Text style={[styles.labelText, { color: colors.text }]} numberOfLines={1}>
          {CATEGORY_LABELS[category]}
        </Text>
      </View>
      <TripleCell
        value={scores.libre[category]}
        onPress={() => onScorePress('libre', category)}
        isClickable={isClickableLibre(category)}
        playerColor={playerColor}
        isCurrentCategory={currentColumn === 'libre' && currentCategory === category}
      />
      <TripleCell
        value={scores.basEnHaut[category]}
        onPress={() => onScorePress('basEnHaut', category)}
        isClickable={isClickableBasEnHaut(category)}
        playerColor={playerColor}
        isCurrentCategory={currentColumn === 'basEnHaut' && currentCategory === category}
      />
      <TripleCell
        value={scores.hautEnBas[category]}
        onPress={() => onScorePress('hautEnBas', category)}
        isClickable={isClickableHautEnBas(category)}
        playerColor={playerColor}
        isCurrentCategory={currentColumn === 'hautEnBas' && currentCategory === category}
      />
    </View>
  );

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.cardBackground, borderBottomColor: colors.borderLight },
        isActive && { ...styles.containerActive, borderColor: playerColor, shadowColor: playerColor },
      ]}
      onLayout={(e) => {
        containerYRef.current = e.nativeEvent.layout.y;
      }}
    >
      <View style={styles.columnHeaders}>
        <View style={styles.labelCell} />
        <View style={[styles.headerCell, { backgroundColor: colors.surface }]}>
          <Text style={[styles.headerText, { color: colors.textSecondary }]}>
            {TRIPLE_COLUMN_LABELS.libre}
          </Text>
        </View>
        <View style={[styles.headerCell, { backgroundColor: colors.surface }]}>
          <Text style={[styles.headerText, { color: colors.textSecondary }]}>
            {TRIPLE_COLUMN_LABELS.basEnHaut}
          </Text>
        </View>
        <View style={[styles.headerCell, { backgroundColor: colors.surface }]}>
          <Text style={[styles.headerText, { color: colors.textSecondary }]}>
            {TRIPLE_COLUMN_LABELS.hautEnBas}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Section haute</Text>
        {ROUNDS_ORDER.slice(0, 6).map((cat) => renderRow(cat))}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Section basse</Text>
        {ROUNDS_ORDER.slice(6).map((cat) => renderRow(cat))}
      </View>

      <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
        <View style={styles.labelCell}>
          <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
        </View>
        <View style={[styles.cell, styles.totalCell]}>
          <Text style={[styles.totalValue, { color: colors.text }]}>{totalLibre}</Text>
        </View>
        <View style={[styles.cell, styles.totalCell]}>
          <Text style={[styles.totalValue, { color: colors.text }]}>{totalBasEnHaut}</Text>
        </View>
        <View style={[styles.cell, styles.totalCell]}>
          <Text style={[styles.totalValue, { color: colors.text }]}>{totalHautEnBas}</Text>
        </View>
      </View>
      <View style={[styles.grandTotalRow, { backgroundColor: lightColor }]}>
        <Text style={[styles.grandTotalLabel, { color: playerColor }]}>Total général</Text>
        <Text style={[styles.grandTotalValue, { color: playerColor }]}>{grandTotal}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  containerActive: {
    borderWidth: 2,
    shadowOpacity: 0.3,
  },
  columnHeaders: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  headerCell: {
    flex: 1,
    paddingVertical: 6,
    paddingHorizontal: 4,
    alignItems: 'center',
    borderRadius: 4,
    marginLeft: 2,
  },
  headerText: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  labelCell: {
    width: 88,
    paddingRight: 8,
    justifyContent: 'center',
  },
  labelText: {
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    minHeight: 40,
  },
  cell: {
    flex: 1,
    marginLeft: 2,
    paddingVertical: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 0,
  },
  cellText: {
    fontSize: 14,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 2,
    marginTop: 4,
  },
  totalCell: {
    borderLeftWidth: 0,
    backgroundColor: 'transparent',
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  grandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  grandTotalLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
  grandTotalValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
