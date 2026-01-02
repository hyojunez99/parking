import { createClient } from "@supabase/supabase-js";
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// KEY 확인
if (!supabaseUrl || !supabaseKey) {
  console.error("환경변수에서! env 설정 파일 확인");
}

export default supabase;
