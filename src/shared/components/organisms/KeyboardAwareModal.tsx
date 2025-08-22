import React, { useEffect, useRef } from "react";
import {
  Animated,
  Keyboard,
  Modal,
  PanResponder,
  Platform,
  TouchableOpacity,
  View,
} from "react-native";

interface KeyboardAwareModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  onRequestClose?: () => void;
}

const KeyboardAwareModal: React.FC<KeyboardAwareModalProps> = ({
  visible,
  onClose,
  children,
  onRequestClose,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(300)).current;
  const [keyboardHeight, setKeyboardHeight] = React.useState(0);
  const keyboardHeightAnim = useRef(new Animated.Value(0)).current;

  // Pan responder for drag to close
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return gestureState.dy > 10;
      },
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
          translateY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > 100 || gestureState.vy > 0.5) {
          onClose();
        } else {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  // Modal animations
  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  // Keyboard listeners for iOS
  useEffect(() => {
    if (Platform.OS === "ios") {
      const keyboardWillShow = Keyboard.addListener("keyboardWillShow", (e) => {
        setKeyboardHeight(e.endCoordinates.height);
        Animated.timing(keyboardHeightAnim, {
          toValue: e.endCoordinates.height,
          duration: e.duration || 250,
          useNativeDriver: false,
        }).start();
      });

      const keyboardWillHide = Keyboard.addListener("keyboardWillHide", (e) => {
        setKeyboardHeight(0);
        Animated.timing(keyboardHeightAnim, {
          toValue: 0,
          duration: e.duration || 250,
          useNativeDriver: false,
        }).start();
      });

      return () => {
        keyboardWillShow.remove();
        keyboardWillHide.remove();
      };
    }
  }, [keyboardHeightAnim]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 300,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      onRequestClose={onRequestClose || handleClose}
      animationType="none"
      statusBarTranslucent={true}
      style={{ backgroundColor: "transparent" }}
    >
      <Animated.View
        className="flex-1 justify-end"
        style={{
          backgroundColor: fadeAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ["rgba(0,0,0,0)", "rgba(0,0,0,0.6)"],
          }),
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1000,
        }}
      >
        <TouchableOpacity
          className="flex-1"
          onPress={handleClose}
          activeOpacity={1}
        />
        <Animated.View
          className="rounded-t-[24px]"
          style={{
            backgroundColor: "#FFFFFF",
            transform: [{ translateY }],
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 8,
            overflow: "hidden",
          }}
        >
          <View
            className="flex-row justify-center py-3"
            {...panResponder.panHandlers}
          >
            <View
              className="rounded-full"
              style={{
                width: 32,
                height: 4,
                backgroundColor: "rgba(73,69,79,0.4)",
              }}
            />
          </View>

          <Animated.View
            style={{
              paddingBottom: Platform.OS === "ios" ? keyboardHeightAnim : 0,
            }}
          >
            {children}
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

export default KeyboardAwareModal;
