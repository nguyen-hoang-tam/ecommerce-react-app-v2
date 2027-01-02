import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { subscribeAuthChange, getUserProfile } from './authAPI';
import { authSuccess, setProfile, authLogout } from './authSlice';

function AuthInitializer({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = subscribeAuthChange(async (firebaseUser) => {
      try {
        if (firebaseUser) {
          const token = await firebaseUser.getIdToken();
          const profile = await getUserProfile(firebaseUser.uid);
          dispatch(authSuccess({ user: firebaseUser, token }));
          dispatch(setProfile(profile));
        } else {
          dispatch(authLogout());
        }
      } catch (error) {
        console.error('AuthInitializer error:', error);
        dispatch(authLogout());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  return children;
}

export default AuthInitializer;