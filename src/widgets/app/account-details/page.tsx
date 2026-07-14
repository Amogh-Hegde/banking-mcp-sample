'use client';

import { useTheme, useWidgetSDK } from '@nitrostack/widgets';

interface Account {
  account_number: string;
  customer_id: number;
  account_type: string;
  balance: string;
}

interface ToolResponse {
  account: Account[];
}

export default function AccountDetailsWidget() {
  const theme = useTheme();
  const { getToolOutput } = useWidgetSDK();

  const raw = getToolOutput<any>();

  if (!raw) {
    return <div style={{ padding: 24 }}>Loading account...</div>;
  }

  const data: ToolResponse =
    typeof raw.content?.[0]?.text === 'string'
      ? JSON.parse(raw.content[0].text)
      : raw;

  const account = data.account?.[0];

  if (!account) {
    return <div style={{ padding: 24 }}>No account found.</div>;
  }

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
          background: 'linear-gradient(135deg,#2563eb,#1d4ed8)',
          color: 'white',
          padding: 24
        }}
      >
        <h2 style={{ margin: 0 }}>🏦 Account Details</h2>
        <div style={{ opacity: .85, marginTop: 6 }}>
          Account #{account.account_number}
        </div>
      </div>

      <div style={{ padding: 24 }}>

        <div
          style={{
            background: '#16a34a',
            color: 'white',
            borderRadius: 16,
            padding: 24,
            textAlign: 'center',
            marginBottom: 24
          }}
        >
          <div style={{ opacity: .85 }}>
            Current Balance
          </div>

          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              marginTop: 8
            }}
          >
            ₹{Number(account.balance).toLocaleString('en-IN', {
              minimumFractionDigits: 2
            })}
          </div>
        </div>

        <GridItem
          title="Account Number"
          value={account.account_number}
          icon="🏦"
          dark={isDark}
        />

        <GridItem
          title="Customer ID"
          value={String(account.customer_id)}
          icon="👤"
          dark={isDark}
        />

        <GridItem
          title="Account Type"
          value={account.account_type}
          icon="📂"
          dark={isDark}
        />
      </div>
    </div>
  );
}

function GridItem({
  title,
  value,
  icon,
  dark,
}: {
  title: string;
  value: string;
  icon: string;
  dark: boolean;
}) {
  return (
    <div
      style={{
        padding: 16,
        marginBottom: 16,
        borderRadius: 12,
        background: dark ? '#1f2937' : '#f8fafc',
        border: `1px solid ${dark ? '#374151' : '#e5e7eb'}`
      }}
    >
      <div style={{ opacity: .65, marginBottom: 6 }}>
        {icon} {title}
      </div>

      <div style={{ fontWeight: 600 }}>
        {value}
      </div>
    </div>
  );
}