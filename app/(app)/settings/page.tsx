import { Calendar, Languages, Moon, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-semibold">Settings</h2>
        <p className="text-sm text-muted-foreground">Profile, theme, notifications, calendar defaults and language controls.</p>
      </div>
      <section className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle><User className="mr-2 inline" size={18} /> Profile</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Input defaultValue="Academic Consultant" />
            <Input defaultValue="consultant@example.com" />
            <Button>Save profile</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle><Calendar className="mr-2 inline" size={18} /> Calendar Preferences</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm">Default duration<Input defaultValue="45 minutes" /></label>
            <label className="space-y-2 text-sm">Working hours<Input defaultValue="08:00 - 18:00" /></label>
            <label className="space-y-2 text-sm">Week starts<Input defaultValue="Saturday" /></label>
            <label className="space-y-2 text-sm">Reminder lead<Input defaultValue="30 minutes" /></label>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle><Languages className="mr-2 inline" size={18} /> Language</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button>English</Button>
            <Button variant="secondary">فارسی</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle><Moon className="mr-2 inline" size={18} /> Theme & Notifications</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {["Dark mode available from top bar", "Upcoming session reminders", "Missed session alerts", "Weekly review digest"].map((item) => (
              <label key={item} className="flex items-center justify-between rounded-lg border p-3 text-sm">
                {item}
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-teal-700" />
              </label>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
