import FriendListItem from '../FriendListItem/FriendListItem';
import styles from './FriendList.module.css';

interface Friend {
  avatar: string;
  name: string;
  isOnline: boolean;
  id: number;
}

interface FriendListProps {
  friends: Friend[];
}

const FriendList = ({ friends }: FriendListProps) => {
  return (
    <ul className={styles.friendList}>
      {friends.map(friend => (
        <li key={friend.id}>
          <FriendListItem
            avatar={friend.avatar}
            name={friend.name}
            isOnline={friend.isOnline}
          />
        </li>
      ))}
    </ul>
  );
};

export default FriendList;
