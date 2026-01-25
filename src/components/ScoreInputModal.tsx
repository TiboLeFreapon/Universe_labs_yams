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
import { CATEGORY_LABELS, ScoreCategory } from '../types/score';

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
  const [scoreInput, setScoreInput] = useState('');

  useEffect(() => {
    if (visible) {
      setScoreInput('');
    }
  }, [visible]);

  // Catégories avec scores fixes
  const fixedScoreCategories: ScoreCategory[] = ['full', 'yams', 'petiteSuite', 'grandeSuite'];
  const isFixedScoreCategory = category && fixedScoreCategories.includes(category);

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
    if (!isNaN(score) && score >= 0) {
      onValidate(score);
    }
  };

  const handleFait = () => {
    if (isFixedScoreCategory) {
      onValidate(getFixedScore());
    }
  };

  const handleBlock = () => {
    onValidate(0);
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.title}>Saisir le score</Text>
            <Text style={styles.playerInfo}>{playerName}</Text>
            <Text style={styles.categoryInfo}>{categoryLabel}</Text>

            {isFixedScoreCategory ? (
              <View style={styles.fixedScoreContainer}>
                <Text style={styles.fixedScoreText}>
                  Score: {getFixedScore()} points
                </Text>
              </View>
            ) : (
              <TextInput
                style={styles.input}
                placeholder="Entrez le score"
                keyboardType="number-pad"
                value={scoreInput}
                onChangeText={setScoreInput}
                autoFocus
              />
            )}

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
                <Text style={styles.cancelButtonText}>Annuler</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.blockButton} onPress={handleBlock}>
                <Text style={styles.blockButtonText}>Bloquer (0)</Text>
              </TouchableOpacity>

              {isFixedScoreCategory ? (
                <TouchableOpacity style={styles.faitButton} onPress={handleFait}>
                  <Text style={styles.faitButtonText}>Fait</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={[styles.validateButton, !scoreInput && styles.validateButtonDisabled]}
                  onPress={handleValidate}
                  disabled={!scoreInput}
                >
                  <Text style={styles.validateButtonText}>Valider</Text>
                </TouchableOpacity>
              )}
            </View>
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
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  playerInfo: {
    fontSize: 18,
    color: '#4A90E2',
    fontWeight: '600',
    marginBottom: 5,
  },
  categoryInfo: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 2,
    borderColor: '#4A90E2',
    borderRadius: 8,
    padding: 16,
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  cancelButton: {
    backgroundColor: '#e0e0e0',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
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
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  fixedScoreText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4A90E2',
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
