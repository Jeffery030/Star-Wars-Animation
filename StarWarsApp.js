import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Modal,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function ListScreen({ title, url, film }) {
  const [items, setItems] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState('');

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setItems(film ? data.result : data.results);
      });
  }, []);

  const getName = (item) =>
    film ? item.properties.title : item.name;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <ScrollView>
        {items.map(item => (
          <Swipeable
            key={item.uid}
            renderRightActions={() => (
              <Pressable
                style={styles.swipe}
                onPress={() => {
                  setSelectedItem(getName(item));
                  setModalVisible(true);
                }}>
                <Text style={{ color: 'white' }}>View</Text>
              </Pressable>
            )}>
            <View style={styles.item}>
              <Text>{getName(item)}</Text>
            </View>
          </Swipeable>
        ))}
      </ScrollView>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalBackground}>
          <View style={styles.modal}>
            <Text style={styles.modalText}>{selectedItem}</Text>

            <Pressable
              style={styles.button}
              onPress={() => setModalVisible(false)}>
              <Text style={{ color: 'white' }}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function Planets() {
  return (
    <ListScreen
      title="Planets"
      url="https://www.swapi.tech/api/planets"
    />
  );
}

function Films() {
  return (
    <ListScreen
      title="Films"
      url="https://www.swapi.tech/api/films"
      film={true}
    />
  );
}

function Spaceships() {
  return (
    <ListScreen
      title="Spaceships"
      url="https://www.swapi.tech/api/starships"
    />
  );
}

function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Planets" component={Planets} />
      <Tab.Screen name="Films" component={Films} />
      <Tab.Screen name="Spaceships" component={Spaceships} />
    </Tab.Navigator>
  );
}

function Drawers() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Planets" component={Planets} />
      <Drawer.Screen name="Films" component={Films} />
      <Drawer.Screen name="Spaceships" component={Spaceships} />
    </Drawer.Navigator>
  );
}

export default function StarWarsApp() {
  return (
    <NavigationContainer>
      {Platform.OS === 'ios' ? <Tabs /> : <Drawers />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#eee',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  item: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 8,
    borderRadius: 5,
  },

  swipe: {
    backgroundColor: '#2196f3',
    justifyContent: 'center',
    alignItems: 'center',
    width: 90,
    marginBottom: 8,
    borderRadius: 5,
  },

  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,.5)',
  },

  modal: {
    width: '80%',
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 10,
    alignItems: 'center',
  },

  modalText: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: 'bold',
  },

  button: {
    backgroundColor: '#2196f3',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
});