import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  'login': undefined;
  'signup': undefined;
  'reset-password': undefined;
};

export type TabParamList = {
  'home': undefined;
  'exercises': undefined;
  'tasks': undefined;
  'profile': undefined;
};

export type RootStackParamList = {
  '(auth)': NavigatorScreenParams<AuthStackParamList>;
  '(tabs)': NavigatorScreenParams<TabParamList>;
}; 