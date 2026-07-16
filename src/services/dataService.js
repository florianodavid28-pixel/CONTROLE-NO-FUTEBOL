import { database } from './firebase';
import { ref, push, set, onValue } from 'firebase/database';

export const saveAthleteResponse = async (athleteData) => {
  try {
    const responsesRef = ref(database, 'responses');
    const newResponseRef = push(responsesRef);
    await set(newResponseRef, {
      ...athleteData,
      timestamp: new Date().toISOString(),
      id: newResponseRef.key,
    });
    return newResponseRef.key;
  } catch (error) {
    console.error('Erro ao salvar resposta:', error);
    throw error;
  }
};

export const getAllResponses = (callback) => {
  const responsesRef = ref(database, 'responses');
  onValue(responsesRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      const responsesArray = Object.values(data).sort(
        (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
      );
      callback(responsesArray);
    } else {
      callback([]);
    }
  });
};

export const getAthleteResponses = (athleteName, callback) => {
  const responsesRef = ref(database, 'responses');
  onValue(responsesRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      const athleteResponses = Object.values(data)
        .filter((response) => response.athleteName === athleteName)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      callback(athleteResponses);
    } else {
      callback([]);
    }
  });
};

export const getUniqueAthletes = (callback) => {
  const responsesRef = ref(database, 'responses');
  onValue(responsesRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      const athletes = [...new Set(Object.values(data).map((r) => r.athleteName))];
      callback(athletes);
    } else {
      callback([]);
    }
  });
};