import styles from './TransactionHistory.module.css';

interface Transaction {
  id: string;
  type: string;
  amount: string;
  currency: string;
}

interface TransactionHistoryProps {
  items: Transaction[];
}

const TransactionHistory = ({ items }: TransactionHistoryProps) => {
  return (
    <table className={styles.transactionHistory}>
      <thead>
        <tr>
          <th className={styles.header}>Type</th>
          <th className={styles.header}>Amount</th>
          <th className={styles.header}>Currency</th>
        </tr>
      </thead>

      <tbody>
        {items.map(item => (
          <tr key={item.id} className={styles.row}>
            <td className={styles.cell}>{item.type}</td>
            <td className={styles.cell}>{item.amount}</td>
            <td className={styles.cell}>{item.currency}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TransactionHistory;
