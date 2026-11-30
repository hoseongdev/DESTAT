export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      answer: {
        Row: {
          answers: Json | null;
          created_at: string | null;
          id: number;
          survey_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          answers?: Json | null;
          created_at?: string | null;
          id?: number;
          survey_id?: string | null;
        };
        Update: {
          answers?: Json | null;
          created_at?: string | null;
          id?: number;
          survey_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "answer_survey_id_survey_id_fk";
            columns: ["survey_id"];
            isOneToOne: false;
            referencedRelation: "all_survey_overview";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "answer_survey_id_survey_id_fk";
            columns: ["survey_id"];
            isOneToOne: false;
            referencedRelation: "survey";
            referencedColumns: ["id"];
          },
        ];
      };
      daily_live_survey: {
        Row: {
          count: number | null;
          created_at: string | null;
          id: number;
        };
        ComputedFields: never;
        Insert: {
          count?: number | null;
          created_at?: string | null;
          id?: number;
        };
        Update: {
          count?: number | null;
          created_at?: string | null;
          id?: number;
        };
        Relationships: [];
      };
      daily_visitor: {
        Row: {
          count: number | null;
          day_start: string;
          id: number;
        };
        ComputedFields: never;
        Insert: {
          count?: number | null;
          day_start: string;
          id?: number;
        };
        Update: {
          count?: number | null;
          day_start?: string;
          id?: number;
        };
        Relationships: [];
      };
      survey: {
        Row: {
          created_at: string | null;
          description: string;
          finish: boolean | null;
          id: string;
          image: string;
          owner: string;
          questions: NonNullable<Json>;
          reward_amount: number;
          target_number: number;
          title: string;
          view: number | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string | null;
          description: string;
          finish?: boolean | null;
          id: string;
          image: string;
          owner: string;
          questions: NonNullable<Json>;
          reward_amount: number;
          target_number: number;
          title: string;
          view?: number | null;
        };
        Update: {
          created_at?: string | null;
          description?: string;
          finish?: boolean | null;
          id?: string;
          image?: string;
          owner?: string;
          questions?: NonNullable<Json>;
          reward_amount?: number;
          target_number?: number;
          title?: string;
          view?: number | null;
        };
        Relationships: [];
      };
    };
    Views: {
      all_survey_overview: {
        Row: {
          count: number | null;
          description: string;
          id: string;
          image: string;
          title: string;
          view: number | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
    };
    Functions: {
      increment_daily_visitor: { Args: { day: string }; Returns: undefined };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
