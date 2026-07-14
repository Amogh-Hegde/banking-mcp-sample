'use client';

import { useTheme, useWidgetSDK } from '@nitrostack/widgets';

interface Customer {
  customer_id: number;
  name: string;
  email: string;
  phone: string;
  created_at: string;
}

interface ToolResponse {
  customer: Customer[];
}

export default function FindCustomerWidget() {
  const theme = useTheme();
  const { getToolOutput } = useWidgetSDK();

  const raw = getToolOutput<any>();

  if (!raw) {
    return (
      <div
        style={{
          padding: 24,
          textAlign: 'center',
          fontFamily: 'system-ui',
        }}
      >
        Loading customer...
      </div>
    );
  }

  let data: ToolResponse;

  try {
    data =
      typeof raw.content?.[0]?.text === 'string'
        ? JSON.parse(raw.content[0].text)
        : raw;
  } catch {
    return (
      <div
        style={{
          padding: 24,
          color: '#ef4444',
          fontFamily: 'system-ui',
        }}
      >
        Failed to parse tool output.
      </div>
    );
  }

  const customers = data.customer ?? [];

  const isDark = theme === 'dark';

  return (
    <div
      style={{
        maxWidth: 700,
        margin: '0 auto',
        borderRadius: 18,
        overflow: 'hidden',
        fontFamily: 'Inter, system-ui',
        background: isDark ? '#111827' : '#ffffff',
        color: isDark ? '#f9fafb' : '#111827',
        border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
        boxShadow: isDark
          ? '0 10px 30px rgba(0,0,0,.45)'
          : '0 12px 35px rgba(0,0,0,.08)',
      }}
    >
      <div
        style={{
          padding: 24,
          background:
            'linear-gradient(135deg,#2563eb 0%,#1d4ed8 45%,#1e40af 100%)',
          color: 'white',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 16,
              background: 'rgba(255,255,255,.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
            }}
          >
            👤
          </div>

          <div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              Customer Search
            </div>

            <div
              style={{
                opacity: .85,
                marginTop: 4,
              }}
            >
              {customers.length} customer
              {customers.length !== 1 ? 's' : ''} found
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: 22,
          display: 'grid',
          gap: 18,
        }}
      >
        {customers.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: 40,
              opacity: .7,
            }}
          >
            No matching customers found.
          </div>
        ) : (
          customers.map((customer) => (
            <div
              key={customer.customer_id}
              style={{
                borderRadius: 16,
                padding: 22,
                background: isDark ? '#1f2937' : '#f8fafc',
                border: `1px solid ${
                  isDark ? '#374151' : '#e2e8f0'
                }`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 18,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                    }}
                  >
                    {customer.name}
                  </div>

                  <div
                    style={{
                      opacity: .65,
                      marginTop: 3,
                    }}
                  >
                    Customer #{customer.customer_id}
                  </div>
                </div>

                <div
                  style={{
                    padding: '7px 14px',
                    borderRadius: 999,
                    background: '#16a34a',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                >
                  Active
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
                  gap: 16,
                }}
              >
                <InfoCard
                  title="Email"
                  value={customer.email}
                  icon="📧"
                  dark={isDark}
                />

                <InfoCard
                  title="Phone"
                  value={customer.phone}
                  icon="📞"
                  dark={isDark}
                />

                <InfoCard
                  title="Joined"
                  value={new Date(customer.created_at).toLocaleDateString()}
                  icon="📅"
                  dark={isDark}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function InfoCard({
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
        borderRadius: 12,
        background: dark ? '#111827' : '#ffffff',
        border: `1px solid ${dark ? '#374151' : '#e5e7eb'}`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 8,
          fontSize: 13,
          opacity: .65,
        }}
      >
        <span>{icon}</span>
        <span>{title}</span>
      </div>

      <div
        style={{
          fontWeight: 600,
          wordBreak: 'break-word',
        }}
      >
        {value}
      </div>
    </div>
  );
}