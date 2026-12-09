import { createClient } from "@supabase/supabase-js"

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
export const supabase = url && anonKey ? createClient(url, anonKey) : null

const participantEmails = {
	엄마: "phr5106+bbs1@google.com",
	아빠: "phr5106+bbs2@google.com",
	혜림: "phr5106+bbs3@google.com",
	진서: "phr5106+bbs4@google.com",
	지원: "phr5106+bbs5@google.com",
}

export async function signInParticipant(participant, password) {
	if (!supabase) throw new Error("서버 설정이 아직 완료되지 않았어요.")
	const email = participantEmails[participant]
	if (!email) throw new Error("참여자를 선택해주세요.")
	const { data, error } = await supabase.auth.signInWithPassword({ email, password })
	if (error) throw new Error("이름 또는 비밀번호를 확인해주세요.")
	const { data: account, error: accountError } = await supabase
		.from("participant_accounts")
		.select("participant")
		.eq("user_id", data.user.id)
		.maybeSingle()
	if (accountError || account?.participant !== participant) {
		await supabase.auth.signOut()
		throw new Error("이 참여자 계정 연결이 아직 설정되지 않았어요.")
	}
	return account.participant
}

export async function getSignedInParticipant() {
	if (!supabase) return ""
	const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
	if (sessionError) throw sessionError
	const userId = sessionData.session?.user?.id
	if (!userId) return ""
	const { data, error } = await supabase
		.from("participant_accounts")
		.select("participant")
		.eq("user_id", userId)
		.maybeSingle()
	if (error) throw error
	return data?.participant || ""
}

export async function signOutParticipant() {
	if (!supabase) return
	const { error } = await supabase.auth.signOut()
	if (error) throw error
}
