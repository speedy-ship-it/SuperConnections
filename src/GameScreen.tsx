import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Category, GameState, Puzzle } from './types';
import { puzzles } from './puzzles';

// ─── Layout constants ────────────────────────────────────────────────────────
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_PADDING = 12;
const TILE_GAP = 8;
const MAX_MISTAKES = 4;

// Solved categories are revealed in this fixed order regardless of solve order
const LEVEL_ORDER = ['yellow', 'green', 'blue', 'purple'] as const;

// ─── Helpers ─────────────────────────────────────────────────────────────────
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function initState(puzzle: Puzzle): GameState {
  return {
    remainingWords: shuffle(puzzle.categories.flatMap((c) => c.words)),
    selectedWords: [],
    solvedCategories: [],
    mistakes: 0,
    gameStatus: 'playing',
    message: null,
  };
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function GameScreen() {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const puzzle = puzzles[puzzleIndex % puzzles.length];

  const [gs, setGs] = useState<GameState>(() => initState(puzzle));

  // Animated value drives the grid shake on wrong answer
  const shakeX = useRef(new Animated.Value(0)).current;

  // Auto-clear transient messages while the game is still in play
  useEffect(() => {
    if (!gs.message || gs.gameStatus !== 'playing') return;
    const t = setTimeout(() => setGs((s) => ({ ...s, message: null })), 2500);
    return () => clearTimeout(t);
  }, [gs.message, gs.gameStatus]);

  // ── Actions ──────────────────────────────────────────────────────────────

  const triggerShake = useCallback(() => {
    shakeX.setValue(0);
    Animated.sequence([
      Animated.timing(shakeX, { toValue: 12, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: -12, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 9, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: -9, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 0, duration: 80, useNativeDriver: true }),
    ]).start();
  }, [shakeX]);

  const selectWord = useCallback(
    (word: string) => {
      if (gs.gameStatus !== 'playing') return;
      setGs((s) => {
        if (s.selectedWords.includes(word)) {
          return { ...s, selectedWords: s.selectedWords.filter((w) => w !== word) };
        }
        if (s.selectedWords.length >= 4) return s;
        return { ...s, selectedWords: [...s.selectedWords, word] };
      });
    },
    [gs.gameStatus],
  );

  const doShuffle = useCallback(() => {
    setGs((s) => ({ ...s, remainingWords: shuffle(s.remainingWords) }));
  }, []);

  const deselectAll = useCallback(() => {
    setGs((s) => ({ ...s, selectedWords: [] }));
  }, []);

  const submit = useCallback(() => {
    const { selectedWords, solvedCategories, mistakes, remainingWords } = gs;
    if (selectedWords.length !== 4) return;

    // Check for a matching category (all 4 words match exactly)
    const match = puzzle.categories.find((cat) =>
      selectedWords.every((w) => cat.words.includes(w)),
    );

    if (match) {
      const newSolved: Category[] = [...solvedCategories, match];
      const newRemaining = remainingWords.filter((w) => !match.words.includes(w));
      const won = newSolved.length === puzzle.categories.length;

      setGs((s) => ({
        ...s,
        solvedCategories: newSolved,
        remainingWords: newRemaining,
        selectedWords: [],
        gameStatus: won ? 'won' : 'playing',
        message: won ? 'Brilliant! You got them all!' : null,
      }));
    } else {
      // Count how many selected words belong to any single category
      const isOneAway = puzzle.categories.some(
        (cat) => selectedWords.filter((w) => cat.words.includes(w)).length === 3,
      );
      const newMistakes = mistakes + 1;
      const lost = newMistakes >= MAX_MISTAKES;

      triggerShake();

      setGs((s) => ({
        ...s,
        mistakes: newMistakes,
        selectedWords: [],
        gameStatus: lost ? 'lost' : 'playing',
        message: lost
          ? 'Better luck next time!'
          : isOneAway
            ? 'One away...'
            : 'Not quite!',
      }));
    }
  }, [gs, puzzle, triggerShake]);

  const goNextPuzzle = useCallback(() => {
    const next = (puzzleIndex + 1) % puzzles.length;
    setPuzzleIndex(next);
    setGs(initState(puzzles[next]));
  }, [puzzleIndex]);

  const playAgain = useCallback(() => {
    setGs(initState(puzzle));
  }, [puzzle]);

  // ── Derived values ────────────────────────────────────────────────────────

  const { remainingWords, selectedWords, solvedCategories, mistakes, gameStatus, message } = gs;
  const dotsRemaining = MAX_MISTAKES - mistakes;

  // Build 4-column rows from remaining words
  const gridRows: string[][] = [];
  for (let i = 0; i < remainingWords.length; i += 4) {
    gridRows.push(remainingWords.slice(i, i + 4));
  }

  // Solved categories shown in fixed difficulty order
  const orderedSolved = LEVEL_ORDER.map((level) =>
    solvedCategories.find((c) => c.level === level),
  ).filter((c): c is Category => Boolean(c));

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <Text style={styles.title}>SuperConnections</Text>
        <Text style={styles.subtitle}>
          Puzzle {puzzleIndex + 1} of {puzzles.length}
        </Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Solved category banners ── */}
        {orderedSolved.map((cat) => (
          <View key={cat.id} style={[styles.catBanner, { backgroundColor: cat.color }]}>
            <Text style={styles.catTitle}>{cat.title.toUpperCase()}</Text>
            <Text style={styles.catWords}>{cat.words.join('  ·  ')}</Text>
          </View>
        ))}

        {/* ── Toast message ── */}
        {message ? (
          <View style={styles.toast}>
            <Text style={styles.toastText}>{message}</Text>
          </View>
        ) : null}

        {/* ── Instruction ── */}
        {gameStatus === 'playing' && (
          <Text style={styles.instruction}>Create four groups of four!</Text>
        )}

        {/* ── Word grid (hidden when game is lost) ── */}
        {gameStatus !== 'lost' && gridRows.length > 0 && (
          <Animated.View style={{ transform: [{ translateX: shakeX }] }}>
            <View style={styles.grid}>
              {gridRows.map((row, rowIdx) => (
                <View key={rowIdx} style={styles.row}>
                  {row.map((word) => {
                    const selected = selectedWords.includes(word);
                    return (
                      <TouchableOpacity
                        key={word}
                        style={[styles.tile, selected && styles.tileSelected]}
                        onPress={() => selectWord(word)}
                        activeOpacity={0.75}
                      >
                        <Text
                          style={[styles.tileText, selected && styles.tileTextSel]}
                          adjustsFontSizeToFit
                          numberOfLines={2}
                        >
                          {word}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ))}
            </View>
          </Animated.View>
        )}

        {/* ── Game-over reveal ── */}
        {gameStatus === 'lost' && (
          <View style={styles.revealBox}>
            <Text style={styles.revealTitle}>The categories were:</Text>
            {LEVEL_ORDER.map((level) => {
              const cat = puzzle.categories.find((c) => c.level === level);
              if (!cat) return null;
              const alreadySolved = solvedCategories.some((s) => s.id === cat.id);
              return (
                <View
                  key={cat.id}
                  style={[
                    styles.catBanner,
                    { backgroundColor: cat.color },
                    alreadySolved && styles.catBannerSolved,
                  ]}
                >
                  <Text style={styles.catTitle}>{cat.title.toUpperCase()}</Text>
                  <Text style={styles.catWords}>{cat.words.join('  ·  ')}</Text>
                </View>
              );
            })}
          </View>
        )}

        {/* ── Mistakes tracker ── */}
        {gameStatus === 'playing' && (
          <View style={styles.mistakes}>
            <Text style={styles.mistakesLabel}>Mistakes remaining:</Text>
            <View style={styles.dots}>
              {Array.from({ length: MAX_MISTAKES }).map((_, i) => (
                <View
                  key={i}
                  style={[styles.dot, i < dotsRemaining ? styles.dotAlive : styles.dotDead]}
                />
              ))}
            </View>
          </View>
        )}

        {/* ── Action buttons ── */}
        {gameStatus === 'playing' && (
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.outlineBtn} onPress={doShuffle}>
              <Text style={styles.outlineBtnText}>Shuffle</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.outlineBtn, selectedWords.length === 0 && styles.btnDimmed]}
              onPress={deselectAll}
              disabled={selectedWords.length === 0}
            >
              <Text
                style={[
                  styles.outlineBtnText,
                  selectedWords.length === 0 && styles.textDimmed,
                ]}
              >
                Deselect
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.solidBtn, selectedWords.length < 4 && styles.btnDimmed]}
              onPress={submit}
              disabled={selectedWords.length < 4}
            >
              <Text style={styles.solidBtnText}>Submit</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ── End-of-game buttons ── */}
        {(gameStatus === 'won' || gameStatus === 'lost') && (
          <View style={styles.endBtnRow}>
            <TouchableOpacity style={styles.outlineBtn} onPress={playAgain}>
              <Text style={styles.outlineBtnText}>Play Again</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.solidBtn} onPress={goNextPuzzle}>
              <Text style={styles.solidBtnText}>Next Puzzle →</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // Header
  header: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 12,
    color: '#888888',
    marginTop: 2,
  },

  // Scroll
  scroll: { flex: 1 },
  scrollContent: {
    padding: GRID_PADDING,
    paddingBottom: 48,
  },

  // Solved category banner
  catBanner: {
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 8,
    alignItems: 'center',
  },
  catBannerSolved: {
    opacity: 0.75,
  },
  catTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1A1A1A',
    letterSpacing: 0.8,
  },
  catWords: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    marginTop: 4,
  },

  // Toast message
  toast: {
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 24,
    alignSelf: 'center',
    marginBottom: 10,
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  // Instruction text
  instruction: {
    textAlign: 'center',
    fontSize: 14,
    color: '#666666',
    marginBottom: 14,
  },

  // Word grid
  grid: {
    rowGap: TILE_GAP,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    columnGap: TILE_GAP,
  },
  tile: {
    flex: 1,
    height: 70,
    backgroundColor: '#EFEFF0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  tileSelected: {
    backgroundColor: '#3D3D3D',
  },
  tileText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  tileTextSel: {
    color: '#FFFFFF',
  },

  // Game-over reveal
  revealBox: {
    rowGap: 8,
    marginBottom: 16,
  },
  revealTitle: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1A1A1A',
    marginBottom: 4,
  },

  // Mistakes tracker
  mistakes: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 10,
    marginBottom: 18,
  },
  mistakesLabel: {
    fontSize: 14,
    color: '#666666',
  },
  dots: {
    flexDirection: 'row',
    columnGap: 6,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  dotAlive: {
    backgroundColor: '#5C3D1E',
  },
  dotDead: {
    backgroundColor: '#DDDDDD',
  },

  // Buttons
  btnRow: {
    flexDirection: 'row',
    columnGap: 8,
    justifyContent: 'center',
    marginBottom: 8,
  },
  endBtnRow: {
    flexDirection: 'row',
    columnGap: 12,
    justifyContent: 'center',
    marginTop: 20,
  },
  outlineBtn: {
    borderWidth: 1.5,
    borderColor: '#1A1A1A',
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  outlineBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  solidBtn: {
    backgroundColor: '#1A1A1A',
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  solidBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  btnDimmed: {
    borderColor: '#CCCCCC',
    backgroundColor: '#CCCCCC',
  },
  textDimmed: {
    color: '#AAAAAA',
  },
});
