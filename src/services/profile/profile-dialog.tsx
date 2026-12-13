import { useAtom } from "jotai";
import { useState } from "react";
import { Button, Dialog, useToast } from "@/shared/ui/kit";
import { ProfileInterestsPicker } from "./profile-interests-picker";
import { ProfilePersonalFields } from "./profile-personal-fields";
import { validateBirthDate } from "./profile-validation";
import { profileAtom } from "./store";

export function ProfileDialog({ onClose }: { onClose: () => void }) {
  const [profile, setProfile] = useAtom(profileAtom);
  const { toast } = useToast();

  const [name, setName] = useState(profile?.name ?? "");
  const [birthDate, setBirthDate] = useState(profile?.birthDate ?? "");
  const [interests, setInterests] = useState<string[]>(profile?.interests ?? []);
  const [error, setError] = useState<string | null>(null);

  function handleSave() {
    const birthDateError = validateBirthDate(birthDate);
    if (birthDateError) {
      setError(birthDateError);
      return;
    }
    setProfile({ name: name.trim(), birthDate: birthDate || null, interests });
    toast({ variant: "success", title: "Профиль сохранён" });
    onClose();
  }

  return (
    <Dialog open onClose={onClose} title="Профиль" description="Дата рождения и интересы">
      <div className="space-y-5">
        <ProfilePersonalFields
          name={name}
          birthDate={birthDate}
          error={error}
          onNameChange={setName}
          onBirthDateChange={(value) => {
            setBirthDate(value);
            setError(null);
          }}
        />
        <ProfileInterestsPicker interests={interests} onChange={setInterests} />

        <div className="flex justify-end gap-2 pt-1">
          <Button variant="ghost" onClick={onClose}>
            Отмена
          </Button>
          <Button onClick={handleSave}>Сохранить</Button>
        </div>
      </div>
    </Dialog>
  );
}
