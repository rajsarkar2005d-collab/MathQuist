import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Easing,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const GameScreen = ({ route, navigation }) => {
  const { mode } = route.params;
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const [gameOver, setGameOver] = useState(false);
  const [questions, setQuestions] = useState([]);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const scoreScale = useRef(new Animated.Value(1)).current;
  const timerRef = useRef(null);
  const questionTimerRef = useRef(null);

  // Generate questions based on game mode
  useEffect(() => {
    const generatedQuestions = generateQuestions(mode);
    setQuestions(generatedQuestions);
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (questionTimerRef.current) clearTimeout(questionTimerRef.current);
    };
  }, [mode]);

  // Timer logic
  useEffect(() => {
    if (questions.length === 0 || gameOver) return;
    
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleAnswer(null); // Time's up!
          return 5;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timerRef.current);
  }, [questions, gameOver]);

  const generateQuestions = (mode) => {
    // This is a simplified version. You can expand this with more complex questions
    const questions = [];
    const count = 10; // Number of questions per game
    
    for (let i = 0; i < count; i++) {
      let question, answer, options = [];
      
      switch(mode) {
        case 'mcq':
          const a = Math.floor(Math.random() * 20) + 10;
          const b = Math.floor(Math.random() * 10) + 1;
          const operators = ['+', '-', '*', '/'];
          const op = operators[Math.floor(Math.random() * operators.length)];
          
          question = `${a} ${op} ${b}`;
          answer = eval(question).toFixed(2);
          
          // Generate options
          options = [answer];
          while (options.length < 4) {
            const randomOffset = (Math.random() * 10 + 1) * (Math.random() > 0.5 ? 1 : -1);
            const option = (parseFloat(answer) + randomOffset).toFixed(2);
            if (!options.includes(option)) {
              options.push(option);
            }
          }
          
          // Shuffle options
          options = options.sort(() => Math.random() - 0.5);
          break;
          
        case 'truefalse':
          const num1 = Math.floor(Math.random() * 20) + 1;
          const num2 = Math.floor(Math.random() * 10) + 1;
          const operator = ['+', '-', '*', '/'][Math.floor(Math.random() * 4)];
          const correctAnswer = eval(`${num1}${operator}${num2}`);
          const isTrue = Math.random() > 0.5;
          
          if (isTrue) {
            question = `${num1} ${operator} ${num2} = ${correctAnswer.toFixed(2)}`;
            answer = 'True';
          } else {
            const wrongAnswer = correctAnswer + (Math.random() * 10 + 1) * (Math.random() > 0.5 ? 1 : -1);
            question = `${num1} ${operator} ${num2} = ${wrongAnswer.toFixed(2)}`;
            answer = 'False';
          }
          
          options = ['True', 'False'];
          break;
          
        case 'puzzle':
          const puzzleType = Math.floor(Math.random() * 3);
          
          if (puzzleType === 0) {
            // Number sequence
            const start = Math.floor(Math.random() * 5) + 1;
            const multiplier = Math.floor(Math.random() * 3) + 2;
            const sequence = [start];
            
            for (let j = 1; j < 5; j++) {
              sequence.push(sequence[j-1] * multiplier);
            }
            
            const hiddenIndex = Math.floor(Math.random() * 5);
            answer = sequence[hiddenIndex].toString();
            sequence[hiddenIndex] = '?';
            question = sequence.join(' → ');
            
            // Generate options
            options = [answer];
            while (options.length < 4) {
              const option = Math.floor(Math.random() * 50) + 1;
              if (!options.includes(option.toString())) {
                options.push(option.toString());
              }
            }
            
            // Shuffle options
            options = options.sort(() => Math.random() - 0.5);
          } else if (puzzleType === 1) {
            // Equation puzzle
            const x = Math.floor(Math.random() * 10) + 1;
            const a = Math.floor(Math.random() * 5) + 1;
            const b = Math.floor(Math.random() * 10) + 1;
            const result = a * x + b;
            
            question = `? × ${a} + ${b} = ${result}`;
            answer = x.toString();
            
            // Generate options
            options = [answer];
            while (options.length < 4) {
              const option = Math.floor(Math.random() * 10) + 1;
              if (!options.includes(option.toString())) {
                options.push(option.toString());
              }
            }
            
            // Shuffle options
            options = options.sort(() => Math.random() - 0.5);
          } else {
            // Pattern recognition
            const pattern = [1, 4, 9, 16, '?'];
            answer = '25';
            question = pattern.join(', ');
            options = ['16', '20', '25', '30'];
          }
          break;
      }
      
      questions.push({
        id: i,
        question,
        answer,
        options,
        mode
      });
    }
    
    return questions;
  };

  const handleAnswer = (selectedOption) => {
    if (gameOver) return;
    
    // Clear timers
    clearInterval(timerRef.current);
    clearTimeout(questionTimerRef.current);
    
    const isCorrect = selectedOption === questions[currentQuestion].answer;
    
    // Update score
    if (isCorrect) {
      setScore(prev => prev + 10);
      // Score popup animation
      Animated.sequence([
        Animated.timing(scoreScale, {
          toValue: 1.3,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.spring(scoreScale, {
          toValue: 1,
          friction: 4,
          useNativeDriver: true,
        }),
      ]).start();
    } else if (selectedOption !== null) {
      // Only deduct points for wrong answers, not for timeouts
      setScore(prev => Math.max(0, prev - 5));
      // Shake animation for wrong answer
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: 1,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 0,
          duration: 50,
          useNativeDriver: true,
        }),
      ]).start();
    }
    
    // Show feedback and move to next question
    const isLastQuestion = currentQuestion === questions.length - 1;
    
    if (isLastQuestion) {
      setGameOver(true);
      navigation.navigate('Result', { score });
    } else {
      // Fade out current question
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        // Move to next question
        setCurrentQuestion(prev => prev + 1);
        setTimeLeft(5);
        
        // Fade in next question
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }).start();
      });
    }
  };

  const renderQuestion = () => {
    if (questions.length === 0) return null;
    
    const question = questions[currentQuestion];
    
    return (
      <Animated.View 
        style={[
          styles.questionContainer,
          { opacity: fadeAnim, transform: [{ translateX: shakeAnim.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, -10, 10]
          })}] }
        ]}
      >
        <Text style={styles.questionText}>{question.question}</Text>
        
        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                { 
                  borderColor: ['#00E5FF', '#2EFFA8', '#A66BFF', '#FFE066'][index % 4],
                  shadowColor: ['#00E5FF', '#2EFFA8', '#A66BFF', '#FFE066'][index % 4],
                }
              ]}
              onPress={() => handleAnswer(option)}
              activeOpacity={0.8}
            >
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Animated.Text 
          style={[
            styles.score,
            { transform: [{ scale: scoreScale }] }
          ]}
        >
          {score}
        </Animated.Text>
        <View style={styles.timerContainer}>
          <View style={[styles.timer, { width: `${(timeLeft / 5) * 100}%` }]} />
        </View>
      </View>
      
      <View style={styles.content}>
        {renderQuestion()}
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.questionCounter}>
          Question {currentQuestion + 1} of {questions.length}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 30,
    alignItems: 'center',
  },
  score: {
    fontFamily: 'Poppins-Bold',
    fontSize: 48,
    color: '#00E5FF',
    textShadowColor: 'rgba(0, 229, 255, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  timerContainer: {
    width: '100%',
    height: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 5,
    marginTop: 10,
    overflow: 'hidden',
  },
  timer: {
    height: '100%',
    backgroundColor: '#2EFFA8',
    borderRadius: 5,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  questionContainer: {
    backgroundColor: 'rgba(31, 31, 51, 0.7)',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  questionText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 32,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
  },
  optionsContainer: {
    width: '100%',
  },
  optionButton: {
    backgroundColor: 'rgba(46, 48, 71, 0.7)',
    borderWidth: 2,
    borderRadius: 15,
    padding: 15,
    marginVertical: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  optionText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 22,
    color: '#FFFFFF',
  },
  footer: {
    marginTop: 20,
    alignItems: 'center',
  },
  questionCounter: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#A0A0A0',
  },
});

export default GameScreen;
