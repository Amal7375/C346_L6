import React, {useState} from 'react';
import {ScrollView, View, Text, TouchableOpacity, Image, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

//Define own Question component with appropriate parameters and display
const QuizQuestion = ({question,image,op1,op2,op3,onSelect}) => {

    return (

        <View style={{marginTop: 10, marginBottom: 10}}>
            {/* Amend your code to include image and picker */}
            <Text style={{fontSize: 20,
                fontWeight: 'bold',
                color: '#1e90ff',
                textAlign: 'center',
                }}>{question}. sport is this?</Text>
            <Image
                source={{uri: image}}
                   style={{width: 400, height: 200, marginLeft:5, marginRight:5, marginTop:10}}
            />
            <Picker style={{
                height: 50,
                width: '100%',
                color: 'white',
                backgroundColor: 'green',
                paddingHorizontal: 10
            }} onValueChange={(value) => onSelect(value)}>
                <Picker.Item label={op1} value={op1}/>
                <Picker.Item label={op2} value={op2}/>
                <Picker.Item label={op3} value={op3}/>
            </Picker>
        </View>
    );
};

const QuizApp = () => {
    // Declare necessary State variables
    const [ans1, setAns1] = useState('');
    const [ans2, setAns2] = useState('');
    const [ans3, setAns3] = useState('');

    const checkAnswers = () => {
        let score = 0;

        if (ans1 === 'Badminton') score++;
        if (ans2 === 'PickleBall') score++;
        if (ans3 === 'Football') score++;

        let message = '';

        if (score === 3) message = 'You scored full marks!';
        else if (score === 2) message = 'Good try!';
        else message = "Time to stop playing on your phone,go outside and play for real!";

        Alert.alert(`Your Score: ${score}`, message);

    };

    return (
        <ScrollView style={{marginTop: 40, marginBottom: 50 , backgroundColor: 'lightblue'}}>
            <View style={{ flexDirection: 'row',  justifyContent: 'center', marginTop: 10}}>
                <MaterialIcons name="sports-handball" size={30} color="black" />
                <Text style={{
                    fontSize: 30,
                    fontWeight: 'bold',
                    color: 'black',
                    marginLeft: 10,
                }}>
                    GUESS THE SPORT...
                </Text>
            </View>
            {/* Add custom rendering Quiz Question component with appropriate properties set. */}
            {/* Add at least 3 questions. */}
            <QuizQuestion
                question={1}
                image={'https://www.shutterstock.com/shutterstock/photos/2471771317/display_1500/stock-photo-feather-badminton-shuttlecocks-and-rackets-on-blue-background-space-for-text-2471771317.jpg'}
                op1={'Football'}
                op2={'Badminton'}
                op3={'Pickle ball'}
                onSelect={(value) => setAns1(value)}
            />
            <QuizQuestion
                question={2}
                image={'https://www.shutterstock.com/shutterstock/photos/2194031523/display_1500/stock-photo-senior-picklebsll-player-about-to-serve-holding-the-ball-2194031523.jpg'}
                op1={'Football'}
                op2={'Badminton'}
                op3={'PickleBall'}
                onSelect={(value) => setAns2(value)}
            />
            <QuizQuestion
                question={3}
                image={'https://www.shutterstock.com/shutterstock/photos/2455448973/display_1500/stock-photo-kids-play-football-on-outdoor-stadium-field-children-score-a-goal-during-soccer-game-little-boy-2455448973.jpg'}
                op1={'Football'}
                op2={'Badminton'}
                op3={'Pickle ball'}
                onSelect={(value) => setAns3(value)}
            />


            <TouchableOpacity
                style={{
                    margin: 5, backgroundColor: 'deepskyblue', height: 50, borderRadius: 5,
                    justifyContent: 'center', alignItems: 'center',
                }}
                onPress={checkAnswers}
            >
                <Text style={{fontSize: 20}}>SUBMIT ANSWERS</Text>
            </TouchableOpacity>


        </ScrollView>
    );
};
"Test"

export default QuizApp;


