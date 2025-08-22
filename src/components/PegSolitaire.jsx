// PegSolitaire.jsx — versión adaptable y con selección de tablero
import { useState, useRef, useEffect } from "react";
import {View, StyleSheet, Animated, Pressable, ImageBackground, Modal, Text, ScrollView } from "react-native";
import { Audio } from "expo-av";
import {responsiveWidth, responsiveHeight, responsiveFontSize} from "react-native-responsive-dimensions";
import Marble from "./Marble";
import PegButton from "./PegButton";
import maderaFondo from "../../assets/madera_fondo.jpg";
import { TABLEROS } from "../utils/board";

// Tamaños responsive
const cellSize = responsiveWidth(12);
const marbleSize = cellSize * 0.92;
const offset = (cellSize - marbleSize) / 2;

export default function PegSolitaire({ onVolver }) {
  const [tablero, setTablero] = useState(null);
  const [game, setGame] = useState([]);
  const [selected, setSelected] = useState(null);
  const animRefs = useRef({});
  const [animationsReady, setAnimationsReady] = useState(false);

  // Estados de derrota
  const [isDefeated, setIsDefeated] = useState(false);
  const [showDefeatModal, setShowDefeatModal] = useState(false);
  const boardShake = useRef(new Animated.Value(0)).current;
  const defeatFlash = useRef(new Animated.Value(0)).current;

  // Sonidos
  const selectSound = useRef(null);
  const moveSound = useRef(null);
  const errorSound = useRef(null);
  const defeatSound = useRef(null);

  useEffect(() => {
    loadSounds();
  }, []);

  useEffect(() => {
    if (!animationsReady) return;
    if (!hasAnyMove(game)) triggerDefeat();
  }, [game, animationsReady]);

  const loadSounds = async () => {
  try {
    const select = await Audio.Sound.createAsync(require('../../assets/sounds/select.mp3'));
    const move = await Audio.Sound.createAsync(require('../../assets/sounds/move.mp3'));
    const error = await Audio.Sound.createAsync(require('../../assets/sounds/error.mp3'));
    const defeat = await Audio.Sound.createAsync(require('../../assets/sounds/defeat.mp3'));

    selectSound.current = select.sound;
    moveSound.current = move.sound;
    errorSound.current = error.sound;
    defeatSound.current = defeat.sound;
  } catch (e) {
    console.log('Error cargando sonidos', e);
  }
};

 
const playSound = async (soundRef) => {
  try { await soundRef.current?.replayAsync(); }
  catch (e) { console.log('Error al reproducir sonido', e); }
};


  // 🔹 Crear matriz a partir del tablero
  const crearMatriz = (tablero) => {
    const matriz = Array.from({ length: tablero.filas }, (_, y) =>
      Array.from({ length: tablero.columnas }, (_, x) => 1)
    );
    tablero.huecos.forEach(([y, x]) => { matriz[y][x] = null; });

    // celda inicial vacía
    const centroY = Math.floor(tablero.filas / 2);
    const centroX = Math.floor(tablero.columnas / 2);
    if (matriz[centroY]?.[centroX] !== null) matriz[centroY][centroX] = 0;

    return matriz;
  };

  const initAnimRefs = (board) => {
    const refs = {};
    board.forEach((row, y) => {
      row.forEach((cell, x) => {
        if (cell === 1) refs[`${x},${y}`] = new Animated.ValueXY({ x: x * cellSize + offset, y: y * cellSize + offset });
      });
    });
    animRefs.current = refs;
    setAnimationsReady(true);
  };

  const selectBoard = (key) => {
    const t = TABLEROS[key];
    setTablero(t);
    const matriz = crearMatriz(t);
    setGame(matriz);
    setSelected(null);
    setIsDefeated(false);
    setShowDefeatModal(false);
    initAnimRefs(matriz);
  };

  const resetGame = () => {
    if (!tablero) return;
    const nuevo = crearMatriz(tablero);
    setGame(nuevo);
    setSelected(null);
    setIsDefeated(false);
    setShowDefeatModal(false);
    boardShake.setValue(0);
    defeatFlash.setValue(0);
    initAnimRefs(nuevo);
  };

  const handlePress = (x, y) => {
    if (isDefeated) return;
    if (game[y] === undefined || game[y][x] === undefined || game[y][x] === null)
      return;

    if (selected) {
      const [sx, sy] = selected;
      const dx = x - sx;
      const dy = y - sy;
      const midX = sx + dx / 2;
      const midY = sy + dy / 2;

      const isOrthogonalJump =
        (Math.abs(dx) === 2 && dy === 0) || (Math.abs(dy) === 2 && dx === 0);

      if (
        isOrthogonalJump &&
        game[sy][sx] === 1 &&
        game[y][x] === 0 &&
        game[midY][midX] === 1
      ) {
        playSound(moveSound);
        const oldKey = `${sx},${sy}`;
        const newKey = `${x},${y}`;
        const anim = animRefs.current[oldKey];

        if (!anim) {
          setSelected(null);
          return;
        }

        if (!animRefs.current[newKey]) {
          animRefs.current[newKey] = new Animated.ValueXY({
            x: sx * cellSize + offset,
            y: sy * cellSize + offset,
          });
        }

        Animated.timing(anim, {
          toValue: { x: x * cellSize + offset, y: y * cellSize + offset },
          duration: 260,
          useNativeDriver: false,
        }).start(() => {
          animRefs.current[newKey] = anim;
          delete animRefs.current[oldKey];
          const newGame = game.map((row) => [...row]);
          newGame[sy][sx] = 0;
          newGame[midY][midX] = 0;
          newGame[y][x] = 1;
          setGame(newGame);
        });

        setSelected(null);
      } else {
        playSound(errorSound);
        setSelected(null);
      }
    } else {
      if (game[y][x] === 1) {
        playSound(selectSound);
        setSelected([x, y]);
      }
    }
  };

  const hasAnyMove = (board) => {
    const H = board.length;
    const W = board[0].length;
    const cell = (x, y) =>
      board[y] && board[y][x] !== undefined ? board[y][x] : undefined;

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (cell(x, y) === 1) {
          if (cell(x + 1, y) === 1 && cell(x + 2, y) === 0) return true;
          if (cell(x - 1, y) === 1 && cell(x - 2, y) === 0) return true;
          if (cell(x, y + 1) === 1 && cell(x, y + 2) === 0) return true;
          if (cell(x, y - 1) === 1 && cell(x, y - 2) === 0) return true;
        }
      }
    }
    return false;
  };

  const triggerDefeat = () => {
    if (isDefeated) return;
    setIsDefeated(true);
    playSound(defeatSound);

    Animated.parallel([
      Animated.sequence([
        Animated.timing(boardShake, {
          toValue: 8,
          duration: 60,
          useNativeDriver: true,
        }),
        Animated.timing(boardShake, {
          toValue: -8,
          duration: 60,
          useNativeDriver: true,
        }),
        Animated.timing(boardShake, {
          toValue: 0,
          duration: 60,
          useNativeDriver: true,
        }),
      ]),
      Animated.sequence([
        Animated.timing(defeatFlash, {
          toValue: 0.35,
          duration: 120,
          useNativeDriver: true,
        }),
        Animated.timing(defeatFlash, {
          toValue: 0.0,
          duration: 120,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      setShowDefeatModal(true);
    });
  };

  return (
    <ImageBackground source={maderaFondo} style={styles.fondo}>
      {!tablero && (
        <ScrollView contentContainerStyle={styles.menuContainer}>
          <Text style={styles.title}>Selecciona un tablero</Text>
          {Object.keys(TABLEROS).map((key) => (
            <PegButton
              key={key}
              label={`▶ ${key.charAt(0).toUpperCase() + key.slice(1)}`}
              style={{ width: responsiveWidth(60), marginVertical: 8 }}
              onPress={() => selectBoard(key)}
            />
          ))}
          <PegButton label="⬅ Volver" style={{ width: responsiveWidth(60), marginTop: 20 }} onPress={onVolver} />
        </ScrollView>
      )}

      {tablero && (
        <>
          <Animated.View
            style={[
              styles.boardContainer,
              {
                width: cellSize * tablero.columnas,
                height: cellSize * tablero.filas,
                transform: [{ translateX: boardShake }],
              },
            ]}
          >
            {game.map((row, y) =>
              row.map((cell, x) =>
                cell !== null ? (
                  <Pressable
                    key={`cell-${x},${y}`}
                    onPress={() => handlePress(x, y)}
                    disabled={isDefeated}
                    style={[
                      styles.cell,
                      { left: x * cellSize, top: y * cellSize, backgroundColor: cell === 0 ? "#e6dbb6" : "#d9c6a6" },
                    ]}
                  />
                ) : null
              )
            )}
            {animationsReady &&
              game.map((row, y) =>
                row.map((cell, x) =>
                  cell === 1 ? (
                    <Marble
                      key={`${x},${y}`}
                      x={x}
                      y={y}
                      animatedXY={animRefs.current[`${x},${y}`]}
                      onPress={handlePress}
                      isSelected={selected?.[0] === x && selected?.[1] === y}
                    />
                  ) : null
                )
              )}
          </Animated.View>

          <View style={styles.botones}>
            <PegButton label="🔄 Reiniciar" onPress={resetGame} />
            <PegButton label="⬅ Volver" onPress={onVolver} />
          </View>
        </>
      )}
      {/* Modal de derrota */}
      <Modal visible={showDefeatModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>¡Puedes hacerlo mejor!</Text>
            <View style={styles.modalButtons}>
              <PegButton
                style={styles.defeatButtons}
                label="Reintentar"
                onPress={resetGame}
              />
              <PegButton
                style={styles.defeatButtons}
                label="Volver"
                onPress={onVolver}
              />
            </View>
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fondo: { 
    flex: 1, 
    resizeMode: "cover", 
    alignItems: "center", 
    justifyContent: "center", 
    padding: responsiveWidth(3) },
  menuContainer: { 
    flexGrow: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    gap: 15 
  },
  title: { 
    fontSize: responsiveFontSize(3), 
    fontWeight: "bold", 
    marginBottom: 20, 
    color: "white" 
  },
  boardContainer: { 
    position: "relative",
    borderRadius: responsiveWidth(2) 
  },
  cell: { 
    position: "absolute", 
    width: cellSize, 
    height: cellSize, 
    borderRadius: responsiveWidth(2), 
    borderWidth: 1, 
    borderColor: "#9a7f5a" },
  botones: { 
    marginTop: responsiveHeight(3), 
    flexDirection: "row", 
    gap: responsiveWidth(4) },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
    padding: responsiveWidth(4),
  },
  modalBox: {
    backgroundColor: "#fff",
    padding: responsiveWidth(6),
    borderRadius: responsiveWidth(3),
    alignItems: "center",
    width: responsiveWidth(80),
  },
  modalTitle: {
    fontSize: responsiveFontSize(2.4),
    fontWeight: "bold",
    marginBottom: responsiveHeight(2),
    textAlign: "center",
  },
  modalButtons: {
    flexDirection: "row",
    gap: responsiveWidth(3),
  },
  defeatButtons: {
    flex: 1,
  },
});
