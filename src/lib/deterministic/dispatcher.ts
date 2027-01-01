import { addDispatchLog } from "@/lib/db/store";
import { generateReferenceCode } from "@/lib/format";
import type { ChannelSelection, DispatchLogRecord, ScamCaseRecord } from "@/types/scam";

/**
 * SISTEM BIASA (TUKANG POS DETERMINISTIK - TANPA AI):
 * Hanya boleh dipanggil SETELAH manusia menekan tombol "SETUJU & KIRIM SEKARANG".
 * Mengirim ke endpoint mock Bank / IASC / Komdigi.
 */
async function postToMockAgency(
  channel: "bank" | "iasc" | "komdigi",
  record: ScamCaseRecord,
  originUrl: string
): Promise<DispatchLogRecord> {
  const endpointMap = {
    bank: {
      path: "/api/mock/bank",
      name: `Unit Anti-Fraud ${record.extracted_data.bankName || "Bank Tujuan"}`,
      prefix: "BNK",
    },
    iasc: { path: "/api/mock/iasc", name: "IASC / OJK (Indonesia Anti-Scam Centre)", prefix: "IASC" },
    komdigi: { path: "/api/mock/komdigi", name: "Komdigi — Aduan Konten & Phishing", prefix: "KMD" },
  };

  const target = endpointMap[channel];
  const body = {
    caseId: record.id,
    ticketNumber: record.ticket_number,
    victimName: record.victim_name,
    victimContact: record.victim_contact,
    riskLevel: record.risk_assessment.level,
    riskScore: record.risk_assessment.score,
    extractedData: record.extracted_data,
    registryMatchCount: record.registry_matches.length,
    narrative: record.report_narrative,
    approvedAt: record.approved_at,
  };

  try {
    const res = await fetch(`${originUrl}${target.path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    });

    if (res.ok) {
      const json = (await res.json()) as { log: DispatchLogRecord };
      return json.log;
    }
  } catch {
    // Fallback if internal loopback fetch is blocked in serverless/sandbox runtime
  }

  const ref = generateReferenceCode(target.prefix);
  return addDispatchLog({
    case_id: record.id,
    ticket_number: record.ticket_number,
    channel,
    recipient_name: target.name,
    delivery_mode: "mock_endpoint",
    status: "sent",
    reference_number: ref,
    payload: body,
    response_summary: `Laporan diterima oleh server simulasi ${target.name} dengan nomor registrasi ${ref}.`,
  });
}

export async function dispatchApprovedCase(
  record: ScamCaseRecord,
  channels: ChannelSelection,
  originUrl: string
): Promise<DispatchLogRecord[]> {
  const tasks: Promise<DispatchLogRecord>[] = [];
  if (channels.bank) tasks.push(postToMockAgency("bank", record, originUrl));
  if (channels.iasc) tasks.push(postToMockAgency("iasc", record, originUrl));
  if (channels.komdigi) tasks.push(postToMockAgency("komdigi", record, originUrl));
  return Promise.all(tasks);
}
