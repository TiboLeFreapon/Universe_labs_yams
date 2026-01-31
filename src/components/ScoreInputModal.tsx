import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { CATEGORY_LABELS, ScoreCategory, UPPER_SECTION_CHOICES } from '../types/score';
import { useTheme } from '../contexts/ThemeContext';
import { DieFace } from '../svg';

interface ScoreInputModalProps {
  visible: boolean;
  playerName: string;
  categoryLabel: string;
  category?: ScoreCategory;
  onValidate: (score: number) => void;
  onCancel: () => void;
}

export default function ScoreInputModal({
  visible,
  playerName,
  categoryLabel,
  category,
  onValidate,
  onCancel,
}: ScoreInputModalProps) {
  const { colors } = useTheme();
  const [scoreInput, setScoreInput] = useState('');

  useEffect(() => {
    if (visible) {
      setScoreInput('');
    }
  }, [visible]);

  // Catégories avec scores fixes (section basse)
  const fixedScoreCategories: ScoreCategory[] = ['full', 'yams', 'petiteSuite', 'grandeSuite'];
  const isFixedScoreCategory = category && fixedScoreCategories.includes(category);

  // Catégories section haute avec choix prédéfinis (5 dés max)
  const upperSectionCategories = ['as', 'deux', 'trois', 'quatre', 'cinq', 'six'] as const;
  const isUpperSectionCategory =
    category && upperSectionCategories.includes(category as (typeof upperSectionCategories)[number]);
  const upperChoices = category && isUpperSectionCategory
    ? UPPER_SECTION_CHOICES[category as keyof typeof UPPER_SECTION_CHOICES]
    : [];

  // Face du dé pour la section haute (as=1, deux=2, ... six=6)
  const upperSectionFaceMap = { as: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6 } as const;
  const upperFace =
    category && isUpperSectionCategory
      ? upperSectionFaceMap[category as keyof typeof upperSectionFaceMap]
      : 1;

  // Brelan, Carré et Chance (section basse) : score limité à 30 max
  const isMax30Category = category === 'brelan' || category === 'carre' || category === 'chance';
  const LOWER_SECTION_MAX_30 = 30;

  // Scores fixes pour chaque catégorie
  const getFixedScore = (): number => {
    switch (category) {
      case 'full':
        return 25;
      case 'petiteSuite':
        return 30;
      case 'grandeSuite':
        return 40;
      case 'yams':
        return 50;
      default:
        return 0;
    }
  };

  const handleValidate = () => {
    const score = parseInt(scoreInput, 10);
    if (isNaN(score) || score < 0) return;
    if (isMax30Category && score > LOWER_SECTION_MAX_30) return;
    onValidate(score);
  };

  const parsedScore = parseInt(scoreInput, 10);
  const canValidate =
    scoreInput &&
    !isNaN(parsedScore) &&
    parsedScore >= 0 &&
    (!isMax30Category || parsedScore <= LOWER_SECTION_MAX_30);

  const handleFait = () => {
    if (isFixedScoreCategory) {
      onValidate(getFixedScore());
    }
  };

  const handleBlock = () => {
    onValidate(0);
  };

  const handleUpperChoice = (value: number) => {
    onValidate(value);
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.modalContainer}>
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <TouchableOpacity
              style={[styles.closeButton, { backgroundColor: colors.inputBackground }]}
              onPress={onCancel}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <Text style={[styles.closeButtonText, { color: colors.textSecondary }]}>×</Text>
            </TouchableOpacity>
            <Text style={[styles.title, { color: colors.text }]}>Saisir le score</Text>
            <Text style={[styles.playerInfo, { color: '#4A90E2' }]}>{playerName}</Text>
            <Text style={[styles.categoryInfo, { color: colors.textSecondary }]}>{categoryLabel}</Text>

            {isFixedScoreCategory ? (
              <View style={[styles.fixedScoreContainer, { backgroundColor: colors.inputBackground }]}>
                <Text style={[styles.fixedScoreText, { color: '#4A90E2' }]}>
                  Score: {getFixedScore()} points
                </Text>
              </View>
            ) : isUpperSectionCategory ? (
              <View style={styles.choicesContainer}>
                {upperChoices.map((value) => {
                  const diceCount = value / upperFace;
                  return (
                    <TouchableOpacity
                      key={value}
                      style={[styles.choiceButton, { backgroundColor: colors.inputBackground, borderColor: '#4A90E2' }]}
                      onPress={() => handleUpperChoice(value)}
                    >
                      <View style={styles.diceRow}>
                        {diceCount > 0 &&
                          Array.from({ length: diceCount }).map((_, i) => (
                            <DieFace
                              key={i}
                              face={upperFace}
                              size={28}
                              fill={colors.surface}
                              pipColor="#4A90E2"
                            />
                          ))}
                      </View>
                      <Text style={[styles.choiceButtonText, { color: '#4A90E2' }]}>{value}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ) : (
              <>
                <TextInput
                  style={[styles.input, { backgroundColor: colors.inputBackground, borderColor: '#4A90E2', color: colors.text }]}
                  placeholder={isMax30Category ? 'Score (max 30)' : 'Entrez le score'}
                  placeholderTextColor={colors.textTertiary}
                  keyboardType="number-pad"
                  value={scoreInput}
                  onChangeText={setScoreInput}
                  autoFocus
                />
                {isMax30Category && (
                  <Text style={[styles.hintText, { color: colors.textSecondary }]}>Score maximum : 30</Text>
                )}
              </>
            )}

            {!isUpperSectionCategory && (
              <View style={styles.buttonContainer}>

                {isFixedScoreCategory ? (
                  <TouchableOpacity style={styles.faitButton} onPress={handleFait}>
                    <Text style={styles.faitButtonText}>Fait</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={[styles.validateButton, !canValidate && styles.validateButtonDisabled]}
                    onPress={handleValidate}
                    disabled={!canValidate}
                  >
                    <Text style={styles.validateButtonText}>Valider</Text>
                  </TouchableOpacity>
                )}

                
              <TouchableOpacity style={styles.blockButton} onPress={handleBlock}>
                  <Text style={styles.blockButtonText}>Bloquer (0)</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    maxWidth: 400,
  },
  modalContent: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '300',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  playerInfo: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  categoryInfo: {
    fontSize: 16,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 2,
    borderRadius: 8,
    padding: 16,
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
  },
  hintText: {
    fontSize: 14,
    marginTop: -12,
    marginBottom: 12,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  blockButton: {
    backgroundColor: '#ff9800',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  blockButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  validateButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  validateButtonDisabled: {
    backgroundColor: '#ccc',
  },
  validateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  fixedScoreContainer: {
    width: '100%',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  fixedScoreText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  choicesContainer: {
    width: '100%',
    flexDirection: 'column',
    gap: 10,
    marginBottom: 20,
  },
  choiceButton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  diceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 4,
  },
  choiceButtonText: {
    fontSize: 18,
    fontWeight: '600',
  },
  faitButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  faitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
