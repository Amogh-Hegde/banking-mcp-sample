'use client';

import { useTheme, useWidgetSDK } from '@nitrostack/widgets';

interface Transaction {
  transaction_id: number;
  from_account: string;
  to_account: string;
  amount: string;
  transaction_time: string;
}

interface ToolResponse {
  transactions: Transaction[];
}

export default function RecentTransactionsWidget() {
  const theme = useTheme();
  const { getToolOutput } = useWidgetSDK();

  const raw = getToolOutput<any>();

  if (!raw) {
    return <div style={{ padding: 24 }}>Loading...</div>;
  }

  const data: ToolResponse =
    typeof raw.content?.[0]?.text === 'string'
      ? JSON.parse(raw.content[0].text)
      : raw;

  const transactions = data.transactions ?? [];

  const isDark = theme === 'dark';

  return (
    <div
      style={{
        background: isDark ? '#111827' : '#fff',
        borderRadius: 18,
        overflow: 'hidden',
        border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
        fontFamily: 'Inter, system-ui'
      }}
    >
      <div
        style={{
          padding: 24,
          background: 'linear-gradient(135deg,#2563eb,#1d4ed8)',
          color: 'white'
        }}
      >
        <h2 style={{ margin: 0 }}>
          💳 Recent Transactions
        </h2>

        <div style={{ marginTop: 6, opacity: .8 }}>
          {transactions.length} transaction(s)
        </div>
      </div>

      <div style={{ padding: 20 }}>

        {transactions.length === 0 && (
          <div>No transactions found.</div>
        )}

        {transactions.map(tx => (
          <div
            key={tx.transaction_id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 18,
              borderRadius: 14,
              marginBottom: 14,
              background: isDark ? '#1f2937' : '#f8fafc',
              border: `1px solid ${
                isDark ? '#374151' : '#e5e7eb'
              }`
            }}
          >
            <div>

              <div
                style={{
                  fontWeight: 700,
                  marginBottom: 8
                }}
              >
                ₹{Number(tx.amount).toLocaleString('en-IN', {
                  minimumFractionDigits: 2
                })}
              </div>

              <div
                style={{
                  fontSize: 14,
                  opacity: .7
                }}
              >
                {tx.from_account} → {tx.to_account}
              </div>

              <div
                style={{
                  fontSize: 13,
                  opacity: .55,
                  marginTop: 4
                }}
              >
                {new Date(tx.transaction_time).toLocaleString()}
              </div>

            </div>

            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 999,
                background: '#2563eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 22
              }}
            >
              ↗
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}