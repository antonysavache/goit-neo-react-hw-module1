import styles from './FriendListItem.module.css';

interface FriendListItemProps {
  avatar: string;
  name: string;
  isOnline: boolean;
}

const FriendListItem = ({ avatar, name, isOnline }: FriendListItemProps) => {
  return (
    <div className={styles.item}>
      <img src={avatar} alt="Avatar" width="48" className={styles.avatar} />
      <p className={styles.name}>{name}</p>
      <p className={`${styles.status} ${isOnline ? styles.online : styles.offline}`}>
        {isOnline ? 'Online' : 'Offline'}
      </p>
    </div>
  );
};

export default FriendListItem;
